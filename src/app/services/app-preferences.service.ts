import { Injectable } from '@angular/core'
import { ApplicationSettings } from '@nativescript/core'
import { BehaviorSubject, Observable } from 'rxjs'

const USERNAME_KEY = 'settings.username'
const API_BASE_URL_KEY = 'settings.apiBaseUrl'

const DEFAULT_USERNAME = 'Estudiante Mobile'
const DEFAULT_API_BASE_URL = 'http://10.0.2.2:3000'

@Injectable({
  providedIn: 'root',
})
export class AppPreferencesService {
  private readonly usernameSubject = new BehaviorSubject<string>(
    ApplicationSettings.getString(USERNAME_KEY, DEFAULT_USERNAME)
  )

  private readonly apiBaseUrlSubject = new BehaviorSubject<string>(
    this.normalizeApiBaseUrl(ApplicationSettings.getString(API_BASE_URL_KEY, DEFAULT_API_BASE_URL))
  )

  get username$(): Observable<string> {
    return this.usernameSubject.asObservable()
  }

  get apiBaseUrl$(): Observable<string> {
    return this.apiBaseUrlSubject.asObservable()
  }

  get username(): string {
    return this.usernameSubject.value
  }

  get apiBaseUrl(): string {
    return this.apiBaseUrlSubject.value
  }

  updateUsername(username: string): void {
    const normalizedUsername = username.trim() || DEFAULT_USERNAME
    ApplicationSettings.setString(USERNAME_KEY, normalizedUsername)
    this.usernameSubject.next(normalizedUsername)
  }

  updateApiBaseUrl(url: string): void {
    const normalizedUrl = this.normalizeApiBaseUrl(url)
    ApplicationSettings.setString(API_BASE_URL_KEY, normalizedUrl)
    this.apiBaseUrlSubject.next(normalizedUrl)
  }

  private normalizeApiBaseUrl(url: string): string {
    const normalized = url.trim()
    if (!normalized) {
      return DEFAULT_API_BASE_URL
    }

    return normalized.endsWith('/') ? normalized.slice(0, -1) : normalized
  }
}
