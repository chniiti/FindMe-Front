import { inject, PLATFORM_ID } from '@angular/core';
import { CanActivateFn, ActivatedRouteSnapshot, RouterStateSnapshot, Router } from '@angular/router';
import { jwtDecode } from 'jwt-decode';
import { isPlatformBrowser } from '@angular/common';

export const roleGuard: CanActivateFn = (
  route: ActivatedRouteSnapshot,
  state: RouterStateSnapshot
) => {
  const expectedRoles: string[] = route.data['expectedRole']; // 👈 roles attendus
  const router = inject(Router);
  const platformId = inject(PLATFORM_ID);

  if (!isPlatformBrowser(platformId)) {
    console.warn("❌ RoleGuard: Pas dans un environnement navigateur.");
    return false;
  }

  const token = localStorage.getItem('token');

  if (!token) {
    console.warn("❌ RoleGuard: Aucun token trouvé.");
    router.navigate(['/login']);
    return false;
  }

  try {
    const decoded: any = jwtDecode(token);
    const userRole = decoded?.role;

    console.log("🔐 RoleGuard: Rôle extrait du token:", userRole);

    if (userRole && expectedRoles.includes(userRole)) {
      console.log("✅ RoleGuard: Accès autorisé pour le rôle:", userRole);
      return true;
    } else {
      console.warn("🚫 RoleGuard: Rôle non autorisé.");
      router.navigate(['/login']);
      return false;
    }
  } catch (error) {
    console.error("❌ RoleGuard: Erreur lors du décodage du token:", error);
    router.navigate(['/login']);
    return false;
  }
};
