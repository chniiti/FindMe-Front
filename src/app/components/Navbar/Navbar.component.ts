import { Component, OnInit, Inject, PLATFORM_ID, HostListener } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { Router } from '@angular/router';
@Component({
  selector: 'app-Navbar',
  templateUrl: './Navbar.component.html',
  styleUrl: './Navbar.component.scss'
})
export class NavbarComponent {
  isMenuOpen = false;
  localStorageRole: string | null = null;
  showDropdown = false;
  
  constructor(@Inject(PLATFORM_ID) private platformId: Object,private router: Router,) {}

  ngOnInit() {
    if (isPlatformBrowser(this.platformId)) {
      this.localStorageRole = localStorage.getItem('role');
      console.log(this.localStorageRole)
    }
  }
  logout() {
    if (isPlatformBrowser(this.platformId)) {
      localStorage.removeItem('token');
      localStorage.removeItem('role');
      localStorage.removeItem('email');
      
      this.router.navigate(['/acceuil-find-me']).then(() => {
        window.location.reload();
      });
      ;
    }
  }
  toggleMenu() {
    this.isMenuOpen = !this.isMenuOpen;
  }
  toggleDropdown() {
    this.showDropdown = !this.showDropdown;
  }

  
}
