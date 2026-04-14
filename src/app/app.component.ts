import { Component, OnDestroy, OnInit } from '@angular/core'
import { NavigationEnd, Router } from '@angular/router'
import { RouterExtensions } from '@nativescript/angular'
import {
  DrawerTransitionBase,
  RadSideDrawer,
  SlideInOnTopTransition,
} from 'nativescript-ui-sidedrawer'
import { filter } from 'rxjs/operators'
import { Application } from '@nativescript/core'
import { Subscription } from 'rxjs'

import { AppPreferencesService } from '~/app/services/app-preferences.service'
import { FirebaseMessagingService } from '~/app/services/firebase-messaging.service'

@Component({
  selector: 'ns-app',
  templateUrl: 'app.component.html',
})
export class AppComponent implements OnInit, OnDestroy {
  private _activatedUrl: string
  private _sideDrawerTransition: DrawerTransitionBase
  private readonly subscriptions = new Subscription()

  username = ''

  constructor(
    private router: Router,
    private routerExtensions: RouterExtensions,
    private appPreferencesService: AppPreferencesService,
    private firebaseMessagingService: FirebaseMessagingService
  ) {
    // Use the component constructor to inject services.
  }

  ngOnInit(): void {
    this._activatedUrl = '/home'
    this._sideDrawerTransition = new SlideInOnTopTransition()
    this.username = this.appPreferencesService.username

    this.subscriptions.add(
      this.router.events
        .pipe(filter((event: any) => event instanceof NavigationEnd))
        .subscribe((event: NavigationEnd) => (this._activatedUrl = event.urlAfterRedirects))
    )

    this.subscriptions.add(
      this.appPreferencesService.username$.subscribe((username) => {
        this.username = username
      })
    )

    void this.firebaseMessagingService.initialize()
  }

  ngOnDestroy(): void {
    this.subscriptions.unsubscribe()
  }

  get sideDrawerTransition(): DrawerTransitionBase {
    return this._sideDrawerTransition
  }

  isComponentSelected(url: string): boolean {
    return this._activatedUrl === url
  }

  onNavItemTap(navItemRoute: string): void {
    this.routerExtensions.navigate([navItemRoute], {
      transition: {
        name: 'fade',
      },
    })

    const sideDrawer = <RadSideDrawer>Application.getRootView()
    sideDrawer.closeDrawer()
  }
}
