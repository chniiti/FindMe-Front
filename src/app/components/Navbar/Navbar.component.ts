import { Component, Inject, PLATFORM_ID, OnInit, OnDestroy, ElementRef, HostListener, ViewChild } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { Subscription } from 'rxjs';
import { jwtDecode } from 'jwt-decode';

@Component({
  selector: 'app-Navbar',
  templateUrl: './Navbar.component.html',
  styleUrls: ['./Navbar.component.scss']
})
export class NavbarComponent implements OnInit, OnDestroy {
  isMenuOpen = false;
  showDropdown =false;
  roleFromToken: string | null = null;
  showSideBar = false;
  private subscription?: Subscription;
  @ViewChild('dropdownToggle') dropdownToggle!: ElementRef;
  @ViewChild('dropdownMenu') dropdownMenu!: ElementRef;
  constructor(
    @Inject(PLATFORM_ID) private platformId: Object,
    private router: Router,
    private authService: AuthService,
    private elementRef: ElementRef  // Inject ElementRef to access component's DOM
  ) {}

  ngOnInit(): void {
    if (isPlatformBrowser(this.platformId)) {
      const token = localStorage.getItem('token');
      if (token) {
        try {
          const decoded: any = jwtDecode(token);
          this.roleFromToken = decoded?.role || null;
          console.log("🔑 Rôle extrait du token :", this.roleFromToken);
        } catch (error) {
          console.error("❌ Erreur lors du décodage du token :", error);
          this.roleFromToken = null;
        }
      } else {
        this.subscription = this.authService.role$.subscribe((role) => {
          this.roleFromToken = role;
          console.log('🔄 Rôle mis à jour dans Navbar :', this.roleFromToken);
          if (this.roleFromToken === null) {
            // Handle null role if needed
          }
        });
      }
    }
  }
  

  ngOnDestroy(): void {
    this.subscription?.unsubscribe();
  }

  logout() {
    if (isPlatformBrowser(this.platformId)) {
      this.authService.logout();
      this.router.navigate(['/acceuil-find-me']).then(() => {
        window.location.reload();
      });
    }
  }

  toggleMenu() {
    this.isMenuOpen = !this.isMenuOpen;
  }

  toggleSideBar() {
    this.showSideBar = !this.showSideBar;
  }
  toggleDropdown() {
    this.showDropdown = !this.showDropdown;
    }
      // Listen for all document clicks
  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent) {
    if (!this.showDropdown) return;

    const target = event.target as HTMLElement;
    const clickedToggle = this.dropdownToggle?.nativeElement.contains(target);
    const clickedMenu = this.dropdownMenu?.nativeElement.contains(target);

    if (!clickedToggle && !clickedMenu) {
      this.showDropdown = false;
    }
  }
}
