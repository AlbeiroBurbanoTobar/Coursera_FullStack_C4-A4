import { Component, OnInit } from '@angular/core'
import { Application } from '@nativescript/core'
import { RadSideDrawer } from 'nativescript-ui-sidedrawer'

import { AppPreferencesService } from '~/app/services/app-preferences.service'

@Component({
  selector: 'Settings',
  templateUrl: './settings.component.html',
})
export class SettingsComponent implements OnInit {
  username = ''
  apiBaseUrl = ''
  saveMessage = ''

  constructor(private appPreferencesService: AppPreferencesService) {}

  ngOnInit(): void {
    this.username = this.appPreferencesService.username
    this.apiBaseUrl = this.appPreferencesService.apiBaseUrl
  }

  onDrawerButtonTap(): void {
    const sideDrawer = <RadSideDrawer>Application.getRootView()
    sideDrawer.showDrawer()
  }

  onSaveTap(): void {
    this.appPreferencesService.updateUsername(this.username)
    this.appPreferencesService.updateApiBaseUrl(this.apiBaseUrl)

    this.username = this.appPreferencesService.username
    this.apiBaseUrl = this.appPreferencesService.apiBaseUrl
    this.saveMessage = 'Configuracion guardada de forma persistente.'
  }
}
