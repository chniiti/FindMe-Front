import { Component } from '@angular/core';
import { Router } from '@angular/router';


@Component({
  selector: 'app-session-login',
  templateUrl: './session-login.component.html',
  styleUrl: './session-login.component.scss'
})
export class SessionLoginComponent {
  userType: string | null = null;
  selectedNationality: string | null = null;
  nationalityError: boolean = false;
  userTypeError: boolean = false;

  constructor(private router: Router) {}

  onUserTypeSelected(type: string): void {
    console.log('Selected Type:', type);
    this.userType = type;
    this.userTypeError = false; // Clear any previous error
  }

  register(): void {
    if (this.userType === null) {
      console.log('Please select a user type.');
      this.userTypeError = true; // Display error message
      return;
    }

    if (this.userType === 'candidat' && this.selectedNationality) {
      this.nationalityError = false; // Clear any previous error

      if (this.selectedNationality === 'francaise') {
        this.router.navigate(['/register-france']);
      } else if (this.selectedNationality === 'tunisienne') {
        this.router.navigate(['/register-tunisie']);
      }
    } else {
      this.nationalityError = true;
    }
  }
}