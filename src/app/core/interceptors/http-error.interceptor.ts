// src/app/core/interceptors/http-error.interceptor.ts
import { Injectable } from '@angular/core';
import { HttpRequest, HttpHandler, HttpEvent, HttpInterceptor, HttpErrorResponse } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { MatSnackBar } from '@angular/material/snack-bar';

@Injectable()
export class HttpErrorInterceptor implements HttpInterceptor {

  constructor(private snackBar: MatSnackBar) {}

  intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    return next.handle(req).pipe(
      catchError((error: HttpErrorResponse) => {
        let errorMessage = 'Une erreur est survenue';
        
        if (error.status === 0) {
          errorMessage = 'Problème de connexion internet';
        } else if (error.status >= 400 && error.status < 500) {
          errorMessage = error.error?.message || 'Requête invalide';
        } else if (error.status >= 500) {
          errorMessage = 'Erreur serveur, veuillez réessayer plus tard';
        }
        
        this.snackBar.open(errorMessage, 'Fermer', { 
          duration: 5000,
          panelClass: ['error-snackbar']
        });
        
        return throwError(() => error);
      })
    );
  }
}