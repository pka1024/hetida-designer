import { Routes } from '@angular/router';
import { HomeComponent } from './components/home/home.component';
import { AuthCallbackComponent } from './components/auth-callback/auth-callback.component';
import { AuthGuard } from './auth/auth.guard';
import { AppComponent } from './app.component';

export const appRoutes: Routes = [
  {
    path: 'home',
    component: HomeComponent,
    canActivate: [AuthGuard]
  },
  { path: 'authcallback', component: AuthCallbackComponent },
  { path: '', pathMatch: 'full', redirectTo: 'home' },
  {
    path: '**',
    component: AppComponent,
    canActivate: [AuthGuard]
  }
];
