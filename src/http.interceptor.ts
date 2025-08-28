import { HttpInterceptorFn } from '@angular/common/http';
import {inject} from '@angular/core';


const UNSECURED_ENDPOINTS = [
  "user/registration",
  "public/ping",
  "auth/register",
]

export const httpInterceptor: HttpInterceptorFn = (req, next) => {
  if( UNSECURED_ENDPOINTS.find( x=> req.url.includes(x))){
    return next(req);
  }

  // const clientState: UserStateService = inject(UserStateService);

  const modified = req.clone({
    // headers: req.headers.set('Authorization', `Bearer ${clientState.authProfile$.value.access_token}`)
  });
  return next(modified);
};
