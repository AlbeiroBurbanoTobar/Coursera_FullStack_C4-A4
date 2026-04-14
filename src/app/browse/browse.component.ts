import { Component, OnDestroy, OnInit } from '@angular/core'
import * as camera from '@nativescript/camera'
import { CameraUpdate, GoogleMap, MapReadyEvent, MapType } from '@nativescript/google-maps'
import { shareImage, shareText } from '@nativescript/social-share'
import { RadSideDrawer } from 'nativescript-ui-sidedrawer'
import { Application, ImageSource } from '@nativescript/core'
import * as Toast from 'nativescript-toast'
import { Subscription } from 'rxjs'

import {
  FirebaseNotificationItem,
  FirebaseMessagingService,
} from '~/app/services/firebase-messaging.service'

@Component({
  selector: 'Browse',
  templateUrl: './browse.component.html',
})
export class BrowseComponent implements OnInit, OnDestroy {
  firebaseStatus = 'Inicializando Firebase...'
  firebaseToken = 'Pendiente'
  notifications: FirebaseNotificationItem[] = []

  capturedImage: ImageSource | null = null
  cameraStatus = 'Toma una foto para compartirla por social-share.'

  readonly mapCenter = {
    lat: 4.60971,
    lng: -74.08175,
    zoom: 14,
  }

  private readonly subscriptions = new Subscription()
  private googleMap?: GoogleMap

  constructor(private firebaseMessagingService: FirebaseMessagingService) {}

  ngOnInit(): void {
    this.subscriptions.add(
      this.firebaseMessagingService.status$.subscribe((status) => {
        this.firebaseStatus = status
      })
    )

    this.subscriptions.add(
      this.firebaseMessagingService.token$.subscribe((token) => {
        this.firebaseToken = token
      })
    )

    this.subscriptions.add(
      this.firebaseMessagingService.notifications$.subscribe((notifications) => {
        this.notifications = notifications
      })
    )
  }

  ngOnDestroy(): void {
    this.subscriptions.unsubscribe()
  }

  onDrawerButtonTap(): void {
    const sideDrawer = <RadSideDrawer>Application.getRootView()
    sideDrawer.showDrawer()
  }

  async onRefreshTokenTap(): Promise<void> {
    await this.firebaseMessagingService.refreshToken()
  }

  onShareTextTap(): void {
    const shareMessage =
      'Estoy avanzando en el modulo 4 del curso Mobile Multiplataforma con NativeScript, Angular y Redux.'
    shareText(shareMessage, 'Modulo 4 MobileCourse')
    Toast.makeText('Abriendo opciones para compartir texto', 'short').show()
  }

  async onTakePictureTap(): Promise<void> {
    if (!camera.isAvailable()) {
      this.cameraStatus = 'La camara no esta disponible en este dispositivo o simulador.'
      Toast.makeText(this.cameraStatus, 'short').show()
      return
    }

    const permissions = await camera.requestPermissions()
    if (!permissions?.Success) {
      this.cameraStatus = 'No se otorgaron permisos para usar la camara.'
      Toast.makeText(this.cameraStatus, 'short').show()
      return
    }

    try {
      const imageAsset = await camera.takePicture({
        width: 1280,
        height: 1280,
        keepAspectRatio: true,
        saveToGallery: true,
      })

      this.capturedImage = await ImageSource.fromAsset(imageAsset)
      this.cameraStatus = 'Foto capturada y lista para compartirse.'
      Toast.makeText('Foto tomada correctamente', 'short').show()
    } catch (error) {
      this.cameraStatus = `No fue posible tomar la foto: ${this.getErrorMessage(error)}`
      Toast.makeText('No se pudo abrir la camara', 'short').show()
    }
  }

  onShareImageTap(): void {
    if (!this.capturedImage) {
      Toast.makeText('Primero toma una foto para poder compartirla', 'short').show()
      return
    }

    shareImage(this.capturedImage, {
      caption: 'Imagen capturada desde la app del modulo 4',
      subject: 'Modulo 4 MobileCourse',
      fileFormat: 'jpg',
    })
    Toast.makeText('Abriendo opciones para compartir imagen', 'short').show()
  }

  onMapReady(event: MapReadyEvent): void {
    this.googleMap = event.map
    this.googleMap.mapType = MapType.Normal
    this.googleMap.uiSettings.zoomControlsEnabled = true

    this.googleMap.clear()
    this.googleMap.addMarker({
      position: {
        lat: this.mapCenter.lat,
        lng: this.mapCenter.lng,
      },
      title: 'Sede de referencia del curso',
      snippet: 'Marker configurado con Google Maps',
      color: '#d93025',
    })

    this.googleMap.animateCamera(
      CameraUpdate.fromCoordinate(
        {
          lat: this.mapCenter.lat,
          lng: this.mapCenter.lng,
        },
        this.mapCenter.zoom
      )
    )
  }

  private getErrorMessage(error: unknown): string {
    if (error instanceof Error) {
      return error.message
    }

    return `${error}`
  }
}
