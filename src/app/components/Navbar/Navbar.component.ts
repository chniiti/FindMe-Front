import { Component, Inject, PLATFORM_ID, OnInit, OnDestroy, ElementRef, HostListener, ViewChild } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { Subscription } from 'rxjs';
import { DocumentServiceService } from '../../services/document-service.service';
import { ApiRoutingServiceUser } from '../../services/api-routing-user.service';
import { jwtDecode } from 'jwt-decode';

@Component({
  selector: 'app-Navbar',
  templateUrl: './Navbar.component.html',
  styleUrls: ['./Navbar.component.scss']
})
export class NavbarComponent implements OnInit, OnDestroy {
  ImageProfile: string | null = null;
  profile: any = null;
  userId: number | null = null;
  email: string | null = null;
  roleFromToken: string | null = null;

  isMenuOpen = false;
  showDropdown = false;
  showSideBar = false;

  private subscription?: Subscription;

  @ViewChild('dropdownToggle') dropdownToggle!: ElementRef;
  @ViewChild('dropdownMenu') dropdownMenu!: ElementRef;

  constructor(
    @Inject(PLATFORM_ID) private platformId: Object,
    private apiRoutingServiceUser: ApiRoutingServiceUser,
    private router: Router,
    private authService: AuthService,
    private documentService: DocumentServiceService,
    private elementRef: ElementRef
  ) {}

  ngOnInit(): void {
    if (!isPlatformBrowser(this.platformId)) return;

    // Subscribe to auth state changes (login/logout)
    this.subscription = this.authService.authStateChange.subscribe(isAuthenticated => {
      if (isAuthenticated) {
        const token = this.authService.getToken();
        if (token) {
          this.handleToken(token);
        }
      } else {
        // Clear profile info on logout
        this.clearProfile();
      }
    });

    // Initial load if token exists
    const token = this.authService.getToken();
    if (token) {
      this.handleToken(token);
    }
  }

  ngOnDestroy(): void {
    this.subscription?.unsubscribe();
  }

  private handleToken(token: string): void {
    try {
      const decoded: any = jwtDecode(token);
      this.roleFromToken = decoded?.role ?? null;
      this.email = decoded?.email ?? null;
      this.userId = decoded?.userId ?? null;

      if (!this.email || !this.userId) {
        console.error('❌ Email ou userId non trouvé dans le token !');
        return;
      }

      this.loadProfileData(token);
    } catch (error) {
      console.error('❌ Erreur lors du décodage du token :', error);
      this.roleFromToken = null;
    }
  }

  private loadProfileData(token: string): void {
    this.documentService.getDocumentsByUserAndFolder(this.userId!, 'ProfileImage').subscribe({
      next: (response) => {
        if (response && response.length > 0) {
          this.ImageProfile = response[0].presignedUrl;
          console.log('Document uploaded successfully:', this.ImageProfile);
        }
      },
      error: (error) => {
        console.error('Erreur lors de la récupération de l\'image de profil :', error);
      }
    });

    this.apiRoutingServiceUser.getUserByEmail(this.email!, token).subscribe({
      next: (response) => {
        this.profile = response;
        console.log('✅ Infos personnelles récupérées avec succès :', response);
      },
      error: (error) => {
        console.error('❌ Erreur lors de la récupération des infos personnelles', error);
      }
    });
  }

  private clearProfile(): void {
    this.ImageProfile = null;
    this.profile = null;
    this.userId = null;
    this.email = null;
    this.roleFromToken = null;
  }

  logout(): void {
    if (!isPlatformBrowser(this.platformId)) return;

    this.authService.logout();
    this.router.navigate(['/acceuil-find-me']).then(() => {
      window.location.reload();
    });
  }

  toggleMenu(): void {
    this.isMenuOpen = !this.isMenuOpen;
  }

  toggleSideBar(): void {
    this.showSideBar = !this.showSideBar;
  }

  toggleDropdown(): void {
    this.showDropdown = !this.showDropdown;
  }

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent): void {
    if (!this.showDropdown) return;

    const target = event.target as HTMLElement;
    const clickedToggle = this.dropdownToggle?.nativeElement.contains(target);
    const clickedMenu = this.dropdownMenu?.nativeElement.contains(target);

    if (!clickedToggle && !clickedMenu) {
      this.showDropdown = false;
    }
  }
}
