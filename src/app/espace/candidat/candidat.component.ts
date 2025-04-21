import { Component, Inject, PLATFORM_ID, OnInit, OnDestroy } from '@angular/core';
import { AuthService } from '../../services/auth.service';
import { isPlatformBrowser } from '@angular/common';
import { Router } from '@angular/router';
import { ApiRoutingServiceUser } from '../../services/api-routing-user.service';
import { DocumentServiceService } from '../../services/document-service.service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-candidat-espace',
  templateUrl: './candidat.component.html',
  styleUrl: './candidat.component.scss'
})
export class CandidatEspaceComponent implements OnInit, OnDestroy {
  ImageProfile: string | null = null;
  profile: any = null;
  userId: number | null = null;
  email: string | null = null;
  activeSection: string = 'accueil';
  urlEndString: string = '';
  private subscription?: Subscription;

  constructor(
    private apiRoutingServiceUser: ApiRoutingServiceUser,
    @Inject(PLATFORM_ID) private platformId: Object,
    private router: Router,
    private authService: AuthService,
    private documentService: DocumentServiceService
  ) {
    if (isPlatformBrowser(this.platformId)) {
      this.getUrlEndString();
  
      // Subscribe to auth state changes
      this.subscription = this.authService.authStateChange.subscribe(isAuthenticated => {
        if (isAuthenticated) {
          this.loadProfileData();
        } else {
          this.clearProfile();
        }
      });
  
      // Initial load if authenticated
      if (this.authService.isAuthenticated()) {
        this.loadProfileData();
      }
    }
  }

  ngOnInit() {
    if (!isPlatformBrowser(this.platformId)) return;

    this.getUrlEndString();
  }

  ngOnDestroy(): void {
    this.subscription?.unsubscribe();
  }

  private loadProfileData(): void {
    const token = this.authService.getToken();
    if (!token) {
      console.error('❌ Token non trouvé !');
      return;
    }

    const decoded = this.authService.getDecodedToken();
    this.email = decoded?.email ?? null;
    this.userId = decoded?.userId ?? null;

    if (!this.email || !this.userId) {
      console.error('❌ Données utilisateur manquantes dans le token !');
      return;
    }

    this.loadProfileImage();
    this.loadUserProfile(token);
  }

  private loadProfileImage(): void {
    this.documentService.getDocumentsByUserAndFolder(this.userId!, "ProfileImage").subscribe(
      response => {
        if (response && response.length > 0) {
          this.ImageProfile = response[0].presignedUrl;
        }
      },
      error => {
        console.error('Erreur lors du chargement de l\'image de profil:', error);
      }
    );
  }

  private loadUserProfile(token: string): void {
    this.apiRoutingServiceUser.getUserByEmail(this.email!, token).subscribe(
      (response: any) => {  
        this.profile = response;
        console.log('✅ Profil utilisateur chargé:', response);
      },
      (error: any) => {
        console.error('❌ Erreur lors du chargement du profil:', error);
      }
    );
  }

  private clearProfile(): void {
    this.ImageProfile = null;
    this.profile = null;
    this.userId = null;
    this.email = null;
  }

  logout() {
    if (isPlatformBrowser(this.platformId)) {
      this.authService.logout();
      this.router.navigate(['/acceuil-find-me']).then(() => {
        window.location.reload();
      });
    }
  }

  private getUrlEndString() {
    const urlSegments = this.router.url.split('/');
    this.urlEndString = urlSegments[urlSegments.length - 1];
    console.log('Dernier segment URL:', this.urlEndString);
  }
}
