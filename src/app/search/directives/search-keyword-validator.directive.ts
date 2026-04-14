import { Directive, Input, forwardRef } from '@angular/core'
import { AbstractControl, NG_VALIDATORS, ValidationErrors, Validator } from '@angular/forms'

@Directive({
  selector: '[appSearchKeywordValidator][ngModel]',
  providers: [
    {
      provide: NG_VALIDATORS,
      useExisting: forwardRef(() => SearchKeywordValidatorDirective),
      multi: true,
    },
  ],
})
export class SearchKeywordValidatorDirective implements Validator {
  @Input('appSearchKeywordValidator') minLength = 3

  validate(control: AbstractControl): ValidationErrors | null {
    const rawValue = control.value as string | null | undefined
    const value = (rawValue ?? '').trim()

    if (!value) {
      return null
    }

    const isLengthValid = value.length >= Number(this.minLength)
    const hasOnlyAllowedCharacters = /^[a-zA-Z0-9\s]+$/.test(value)

    if (isLengthValid && hasOnlyAllowedCharacters) {
      return null
    }

    return {
      searchKeywordInvalid: {
        requiredLength: this.minLength,
        actualLength: value.length,
      },
    }
  }
}
