import { HttpInterceptorFn } from '@angular/common/http';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  
  const token ='12345-mi-token-secreto';

  const authReq = req.clone({
      setHeaders: {
        Authorization: `Bearer ${token}`
      }
  });
  
  return next(authReq);
};
