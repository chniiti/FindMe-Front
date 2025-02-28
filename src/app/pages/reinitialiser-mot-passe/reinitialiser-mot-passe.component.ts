import { Component, OnInit } from '@angular/core';
import { AbstractControl, FormBuilder, FormControl, FormGroup, ValidationErrors, Validators } from '@angular/forms';

@Component({
  selector: 'app-reinitialiser-mot-passe',
  templateUrl: './reinitialiser-mot-passe.component.html',
  styleUrls: ['./reinitialiser-mot-passe.component.scss']
})
export class ReinitialiserMotPasseComponent implements OnInit {
  resetPasswordForm: FormGroup;
  passwordVisible = false;
  confirmPasswordVisible = false;

  constructor(private fb: FormBuilder) {
    this.resetPasswordForm = this.fb.group({
      password: ['', [Validators.required, Validators.minLength(6)]],
      confirmPassword: ['', Validators.required]
    }, { validator: this.passwordMatchValidator });
  }

  ngOnInit(): void {
  }

  // Custom validator pour vérifier si les mots de passe correspondent
  passwordMatchValidator(control: AbstractControl): ValidationErrors | null {
    const password = control.get('password')?.value;
    const confirmPassword = control.get('confirmPassword')?.value;

    if (password !== confirmPassword) {
      control.get('confirmPassword')!.setErrors({ passwordMismatch: true });
      return { passwordMismatch: true }; // Retourne un objet d'erreurs
    } else {
      control.get('confirmPassword')!.setErrors(null);
      return null; // Retourne null si valide
    }
  }

  onSubmit() {
    if (this.resetPasswordForm.valid) {
      console.log('Formulaire valide, envoi des données...');
      // Ajoutez ici la logique d'envoi des données
    } else {
      console.log('Formulaire invalide');
      // Affichez les erreurs ou effectuez d'autres actions
      Object.keys(this.resetPasswordForm.controls).forEach(key => {
        this.resetPasswordForm.get(key)!.markAsTouched();
      });
    }
  }

  togglePasswordVisibility() {
    this.passwordVisible = !this.passwordVisible;
  }

  toggleConfirmPasswordVisibility() {
    this.confirmPasswordVisible = !this.confirmPasswordVisible;
  }
}
