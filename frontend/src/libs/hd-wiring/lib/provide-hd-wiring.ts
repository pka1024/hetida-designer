import {
  EnvironmentProviders,
  importProvidersFrom,
  makeEnvironmentProviders
} from '@angular/core';
import {
  OWL_MOMENT_DATE_TIME_ADAPTER_OPTIONS,
  OwlMomentDateTimeModule
} from '@danielmoncada/angular-datetime-picker-moment-adapter';

/**
 * Root providers needed by the hd-wiring components:
 * the Moment date-time adapter for the Owl date picker, using UTC.
 */
export function provideHdWiring(): EnvironmentProviders {
  return makeEnvironmentProviders([
    importProvidersFrom(OwlMomentDateTimeModule),
    {
      provide: OWL_MOMENT_DATE_TIME_ADAPTER_OPTIONS,
      useValue: { useUtc: true }
    }
  ]);
}
