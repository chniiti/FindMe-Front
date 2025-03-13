import { Component } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { ApiRoutingServiceUser } from '../../services/api-routing-user.service';


@Component({
  selector: 'app-mot-de-passe-oublier',
  templateUrl: './mot-de-passe-oublier.component.html',
  styleUrls: ['./mot-de-passe-oublier.component.scss']
})
export class MotDePasseOublierComponent {
  showPopup = false
  forgotPasswordForm = new FormGroup({
    email: new FormControl('', [
      Validators.required,
      Validators.email
    ])
  });

  successMessage: string | null = null;
  errorMessage: string | null = null;
  responseMessage: string | null = null; // New property to hold response message

  constructor(private apiRoutingService: ApiRoutingServiceUser) { }

  onSubmit() {
    if (this.forgotPasswordForm.valid) {
      const email = this.forgotPasswordForm.get('email')!.value;
      console.log('Sending password reset request for:', email);
      this.apiRoutingService.requestApi('/forgot-password', { email }).subscribe(
        response => {
          console.log('Password reset response:', response);
          this.errorMessage = null;
          this.openPopup();
        },
        error => {
          console.error('Error sending password reset request:', error);
          this.errorMessage = "Votre e-mail n'a pas été trouvé";
          this.successMessage = null;
        }
      );
    } else {
      console.log('Formulaire non valide');
    }
  }
  openPopup() {
    this.showPopup = true;
  }

  closePopup() {
    this.showPopup = false;
  }
}

