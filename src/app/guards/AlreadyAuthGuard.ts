
import { inject, PLATFORM_ID } from '@angular/core';
import { CanActivateFn } from '@angular/router';
import { Router } from '@angular/router';
import { jwtDecode } from 'jwt-decode';
import { isPlatformBrowser } from '@angular/common';

export const AlreadyAuthGuard: CanActivateFn = () => {
  const router = inject(Router);
  const platformId = inject(PLATFORM_ID);
  if (!isPlatformBrowser(platformId)) return true;

  const token = localStorage.getItem('token');

  if (token) {
    try {
      const decoded: any = jwtDecode(token);
      if (decoded && decoded.role) {
        console.log(' AlreadyAuthGuard: utilisateur déjà connecté, redirection...');
        router.navigate(['/acceuil-find-me']); 
        return false;
      }
    } catch (e) {
      return true;
    }
  }

  return true;
};
