import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { tap } from 'rxjs';
import { SharedService } from './services/shared/shared.service';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const shared = inject(SharedService);
  const router = inject(Router);
  if (req.url.endsWith('/login')) return next(req);

  const token = shared.emp?.token ?? shared.empr?.token;
  const request = token ? req.clone({ setHeaders: { Authorization: `Bearer ${token}` } }) : req;

  return next(request).pipe(tap({
    error: err => {
      if (err.status === 401) {
        shared.logout();
        router.navigate(['/login']);
      }
    }
  }));
};