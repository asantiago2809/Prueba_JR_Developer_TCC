import { HttpInterceptorFn } from '@angular/common/http';

/**
 * Interceptor que agrega el encabezado Authorization a cada petición HTTP
 * saliente si existe un token almacenado en localStorage. Utiliza el
 * formato Bearer conforme a la especificación JWT.
 */
export const jwtInterceptor: HttpInterceptorFn = (req, next) => {
  const token = localStorage.getItem('token');
  if (token) {
    const cloned = req.clone({
      setHeaders: {
        Authorization: `Bearer ${token}`
      }
    });
    return next(cloned);
  }
  return next(req);
};