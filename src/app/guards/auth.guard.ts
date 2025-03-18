import { inject, PLATFORM_ID } from '@angular/core';
import { CanActivateFn } from '@angular/router';
import { Router } from '@angular/router';
import { jwtDecode } from 'jwt-decode';
import { isPlatformBrowser } from '@angular/common';

// Safe helper to get localStorage items
function getLocalStorageItem(key: string, platformId: Object): string | null {
  if (isPlatformBrowser(platformId)) {
    try {
      return localStorage.getItem(key);
    } catch (error) {
      console.error("Erreur d'accès à localStorage:", error);
    }
  }
  return null; // Fallback for non-browser environments
}

export const AuthGuard: CanActivateFn = () => {
  const router = inject(Router);
  const platformId = inject(PLATFORM_ID); // Vérifier l'environnement (navigateur ou non)
  const token = getLocalStorageItem('token', platformId); // Récupérer le token de localStorage
  const role = getLocalStorageItem('role', platformId); // Récupérer le rôle

  console.log('AuthGuard: Vérification de l\'authentification...');

  if (token) {
    try {
      const decodedToken: any = jwtDecode(token);

      // Vérification si le rôle dans localStorage correspond bien à celui dans le token
      if (decodedToken.role !== role) {
        console.warn("AuthGuard: Le rôle du token ne correspond pas à celui stocké.");
        localStorage.clear(); // Supprimer les données invalides
        router.navigate(['/login']);
        return false;
      }

      console.log(`AuthGuard: Utilisateur authentifié, rôle: ${role}`);

      // Laisse l'accès aux routes sécurisées sans rediriger
      return true; 
      
    } catch (error) {
      console.error('AuthGuard: Erreur de décodage du token', error);
      router.navigate(['/login']);
      return false; // Bloquer l'accès en cas de token invalide
    }
  } else {
    console.log('AuthGuard: Pas de token, accès refusé.');
    router.navigate(['/login']);
    return false; // Bloquer l'accès si l'utilisateur n'est pas connecté
  }
};
