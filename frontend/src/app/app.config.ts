import {
  HTTP_INTERCEPTORS,
  provideHttpClient,
  withInterceptorsFromDi
} from '@angular/common/http';
import {
  ApplicationConfig,
  ErrorHandler,
  importProvidersFrom,
  inject,
  provideAppInitializer
} from '@angular/core';
import {
  MAT_DIALOG_DATA,
  MAT_DIALOG_DEFAULT_OPTIONS,
  MatDialogRef
} from '@angular/material/dialog';
import { MAT_FORM_FIELD_DEFAULT_OPTIONS } from '@angular/material/form-field';
import {
  ANIMATION_MODULE_TYPE,
  provideNoopAnimations
} from '@angular/platform-browser/animations';
import { provideRouter } from '@angular/router';
import { provideStore } from '@ngrx/store';
import { provideStoreDevtools } from '@ngrx/store-devtools';
import {
  provideAuth,
  StsConfigHttpLoader,
  StsConfigLoader
} from 'angular-auth-oidc-client';
import { PlotlyViaWindowModule } from 'angular-plotly.js';
import { HD_WIRING_CONFIG, provideHdWiring } from 'hd-wiring';
import {
  MonacoEditorModule,
  NgxMonacoEditorConfig
} from 'ngx-monaco-editor-v2';
import { from, map } from 'rxjs';
import { environment } from '../environments/environment';
import { appRoutes } from './app.routes';
import { AuthInterceptor } from './auth/auth.interceptor';
import { ConfigService } from './service/configuration/config.service';
import { AppErrorHandler } from './service/error-handler/app-error-handler.service';
import { HttpErrorInterceptor } from './service/http-interceptors/http-error.interceptor';
import { LocalStorageService } from './service/local-storage/local-storage.service';
import { NotificationService } from './service/notifications/notification.service';
import { WiringConfigService } from './service/wiring-config/wiring-config.service';
import { appReducers } from './store/app.reducers';

const httpLoaderFactory = (configService: ConfigService) => {
  const authConfig = from(configService.getConfig()).pipe(
    map(config => {
      return {
        authority: config.authConfig?.authority,
        redirectUrl: `${document.baseURI}authcallback`,
        postLogoutRedirectUri: document.baseURI,
        clientId: config.authConfig?.clientId,
        responseType: 'code',
        scope: 'openid',
        silentRenew: true,
        silentRenewUrl: `${document.baseURI}silent-renew.html`,
        ...config.authConfig
      };
    })
  );

  return new StsConfigHttpLoader(authConfig);
};

const monacoConfig: NgxMonacoEditorConfig = {
  // TODO: Broken default baseUrl seems fixed in "monaco-editor" version "0.54.0".
  // https://github.com/microsoft/monaco-editor/issues/4778
  baseUrl: `${document.baseURI}assets/monaco/min/vs`
};

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(appRoutes),
    provideStore(appReducers, {
      runtimeChecks: {
        strictStateImmutability: false,
        strictActionImmutability: false,
        strictStateSerializability: false,
        strictActionSerializability: false
      }
    }),
    !environment.production
      ? provideStoreDevtools({ connectInZone: true })
      : [],
    provideAuth({
      loader: {
        provide: StsConfigLoader,
        useFactory: httpLoaderFactory,
        deps: [ConfigService]
      }
    }),
    provideHdWiring(),
    importProvidersFrom(
      PlotlyViaWindowModule,
      MonacoEditorModule.forRoot(monacoConfig)
    ),
    NotificationService,
    LocalStorageService,
    { provide: HTTP_INTERCEPTORS, useClass: HttpErrorInterceptor, multi: true },
    { provide: HTTP_INTERCEPTORS, useClass: AuthInterceptor, multi: true },
    { provide: ErrorHandler, useClass: AppErrorHandler },
    { provide: MAT_DIALOG_DATA, useValue: {} },
    {
      provide: MAT_DIALOG_DEFAULT_OPTIONS,
      useValue: {
        hasBackdrop: true,
        maxWidth: '95vw',
        width: '95vw',
        disableClose: true
      }
    },
    {
      provide: MAT_FORM_FIELD_DEFAULT_OPTIONS,
      useValue: { floatLabel: 'always' }
    },
    { provide: MatDialogRef, useValue: {} },
    ConfigService,
    provideAppInitializer(() => inject(ConfigService).loadConfig()),
    {
      provide: HD_WIRING_CONFIG,
      useExisting: WiringConfigService // Use the service instance itself
    },
    // The app has always run with the no-op animation driver (previously
    // pulled in by HdWiringModule), with Material told it is 'BrowserAnimations'.
    provideNoopAnimations(),
    // Fix for Frozen Progress bar animation, in an *ngIf condition.
    // https://github.com/angular/components/issues/11453#issuecomment-466038415
    { provide: ANIMATION_MODULE_TYPE, useValue: 'BrowserAnimations' },
    provideHttpClient(withInterceptorsFromDi())
  ]
};
