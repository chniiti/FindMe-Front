import { inject, PLATFORM_ID } from '@angular/core';
import { CanActivateFn } from '@angular/router';
import { ActivatedRouteSnapshot, RouterStateSnapshot, Router } from '@angular/router';
import { isPlatformBrowser } from '@angular/common';

export const roleGuard: CanActivateFn = (
  route: ActivatedRouteSnapshot,
  state: RouterStateSnapshot
) => {
  const expectedRole = route.data['expectedRole'];
  const router = inject(Router);
  const platformId = inject(PLATFORM_ID);

  let role: string | null = null;

  // Check if we're in a browser environment
  if (isPlatformBrowser(platformId)) {
    try {
      role = localStorage.getItem('role');
    } catch (error) {
      console.error('RoleGuard: Erreur lors de l\'accès à localStorage.', error);
    }
  } else {
    console.warn('RoleGuard: localStorage is not available in the server environment.');
  }

  console.log("RoleGuard: Vérification du rôle attendu :", expectedRole, " - Rôle actuel :", role);

  // Check if role exists and if it's valid
  if (role && expectedRole.includes(role)) {
    console.log("RoleGuard: Accès autorisé pour le rôle :", role);
    return true; // Allow access if the role matches
  } else {
    console.warn("RoleGuard: Rôle non autorisé ou non trouvé, redirection vers /login.");
    router.navigate(['/login']); // Redirect to login
    return false; // Block access
  }
};
