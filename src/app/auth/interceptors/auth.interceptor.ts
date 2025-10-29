import { HttpHandlerFn, HttpInterceptorFn, HttpRequest } from '@angular/common/http';
import { inject } from '@angular/core';
import { AuthService } from '../services/auth.service';

export const authInterceptor: HttpInterceptorFn = (req: HttpRequest<unknown>, next: HttpHandlerFn) => {

  const authService = inject(AuthService);

  const token = authService.token();

  const newReq = req.clone({
    headers: req.headers.append('Authorization', `Bearer ${token}`)
  })

  return next(newReq);
};
