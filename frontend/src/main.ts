import { enableProdMode } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';
import { AppComponent } from './app/app.component';
import { appConfig } from './app/app.config';
import { environment } from './environments/environment';

if (environment.production) {
  enableProdMode();
}

bootstrapApplication(AppComponent, appConfig)
  // .then(appRef => {
  //   enables change detection performance monitoring (run in console: ng.profiler.timeChangeDetection())
  //   const componentRef = appRef.components[0];
  //   enableDebugTools(componentRef);
  // })
  .catch(err => console.error(err));
