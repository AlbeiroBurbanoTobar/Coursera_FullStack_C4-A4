import { Injectable, NgZone } from '@angular/core'
import { firebase } from '@nativescript/firebase-core'
import { isIOS } from '@nativescript/core'
import * as Toast from 'nativescript-toast'
import { BehaviorSubject, Observable } from 'rxjs'

export interface FirebaseNotificationItem {
  title: string
  body: string
  receivedAt: string
}

@Injectable({
  providedIn: 'root',
})
export class FirebaseMessagingService {
  private initializePromise?: Promise<void>

  private readonly statusSubject = new BehaviorSubject<string>('Firebase pendiente de inicializacion.')
  private readonly tokenSubject = new BehaviorSubject<string>('Pendiente')
  private readonly notificationsSubject = new BehaviorSubject<FirebaseNotificationItem[]>([])

  constructor(private zone: NgZone) {}

  get status$(): Observable<string> {
    return this.statusSubject.asObservable()
  }

  get token$(): Observable<string> {
    return this.tokenSubject.asObservable()
  }

  get notifications$(): Observable<FirebaseNotificationItem[]> {
    return this.notificationsSubject.asObservable()
  }

  async initialize(): Promise<void> {
    if (this.initializePromise) {
      return this.initializePromise
    }

    this.initializePromise = this.initializeInternal()
    return this.initializePromise
  }

  async refreshToken(): Promise<void> {
    await this.initialize()
    await this.loadToken()
  }

  private async loadToken(): Promise<void> {
    try {
      const token = await firebase().messaging().getToken()
      this.zone.run(() => {
        this.tokenSubject.next(token || 'No disponible')
        this.statusSubject.next(
          token ? 'Firebase listo y token disponible.' : 'Firebase listo, pero el token aun no fue entregado.'
        )
      })
    } catch (error) {
      this.zone.run(() => {
        this.statusSubject.next(`No fue posible refrescar el token: ${this.getErrorMessage(error)}`)
      })
    }
  }

  private async initializeInternal(): Promise<void> {
    this.statusSubject.next('Inicializando Firebase Messaging...')

    try {
      await firebase().initializeApp()
      const messaging = firebase().messaging()

      messaging.showNotificationsWhenInForeground = false
      messaging.onMessage((remoteMessage) => this.handleNotification(remoteMessage, 'Notificacion recibida'))
      messaging.onNotificationTap((remoteMessage) =>
        this.handleNotification(remoteMessage, 'Notificacion abierta desde la bandeja')
      )
      messaging.onToken((token) => {
        this.zone.run(() => {
          this.tokenSubject.next(token)
          this.statusSubject.next('Firebase listo y token sincronizado.')
        })
      })

      if (isIOS) {
        await messaging.requestPermission({
          ios: {
            alert: true,
            badge: true,
            sound: true,
          },
        })
        await messaging.registerDeviceForRemoteMessages()
      }

      await this.loadToken()
    } catch (error) {
      this.initializePromise = undefined
      this.zone.run(() => {
        this.statusSubject.next(`Firebase no pudo inicializarse: ${this.getErrorMessage(error)}`)
      })
    }
  }

  private handleNotification(remoteMessage: any, statusMessage: string): void {
    const notification = this.mapNotification(remoteMessage)
    const toastMessage = notification.body ? `${notification.title}: ${notification.body}` : notification.title

    this.zone.run(() => {
      this.statusSubject.next(statusMessage)
      this.notificationsSubject.next([notification, ...this.notificationsSubject.value].slice(0, 5))
    })

    Toast.makeText(toastMessage, 'short').show()
  }

  private mapNotification(remoteMessage: any): FirebaseNotificationItem {
    const notificationTitle = remoteMessage?.notification?.title || remoteMessage?.data?.title || 'Nueva notificacion'
    const notificationBody =
      remoteMessage?.notification?.body ||
      remoteMessage?.data?.body ||
      remoteMessage?.data?.message ||
      'Mensaje recibido desde Firebase.'

    return {
      title: notificationTitle,
      body: notificationBody,
      receivedAt: new Date().toLocaleString(),
    }
  }

  private getErrorMessage(error: unknown): string {
    if (error instanceof Error) {
      return error.message
    }

    return `${error}`
  }
}
