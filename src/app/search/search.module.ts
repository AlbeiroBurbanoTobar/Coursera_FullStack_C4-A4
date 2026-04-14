import { NgModule, NO_ERRORS_SCHEMA } from '@angular/core'
import { NativeScriptCommonModule, NativeScriptFormsModule } from '@nativescript/angular'

import { SearchRoutingModule } from './search-routing.module'
import { SearchComponent } from './search.component'
import { SearchDetailComponent } from './search-detail.component'
import { SearchKeywordValidatorDirective } from './directives/search-keyword-validator.directive'

@NgModule({
  imports: [NativeScriptCommonModule, NativeScriptFormsModule, SearchRoutingModule],
  declarations: [SearchComponent, SearchDetailComponent, SearchKeywordValidatorDirective],
  schemas: [NO_ERRORS_SCHEMA],
})
export class SearchModule {}
