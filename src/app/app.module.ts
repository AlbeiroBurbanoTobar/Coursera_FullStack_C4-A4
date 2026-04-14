import { NgModule, NO_ERRORS_SCHEMA } from '@angular/core'
import { HttpClientModule } from '@angular/common/http'
import { NativeScriptModule } from '@nativescript/angular'
import { StoreModule } from '@ngrx/store'
import { GoogleMapsModule } from '@nativescript/google-maps/angular'
import { NativeScriptUISideDrawerModule } from 'nativescript-ui-sidedrawer/angular'

import { AppRoutingModule } from './app-routing.module'
import { AppComponent } from './app.component'
import { readNowReducer } from './store/read-now.reducer'
import { READ_NOW_FEATURE_KEY } from './store/read-now.selectors'

@NgModule({
  bootstrap: [AppComponent],
  imports: [
    AppRoutingModule,
    NativeScriptModule,
    HttpClientModule,
    GoogleMapsModule,
    NativeScriptUISideDrawerModule,
    StoreModule.forRoot({
      [READ_NOW_FEATURE_KEY]: readNowReducer,
    }),
  ],
  declarations: [AppComponent],
  schemas: [NO_ERRORS_SCHEMA],
})
export class AppModule {}
