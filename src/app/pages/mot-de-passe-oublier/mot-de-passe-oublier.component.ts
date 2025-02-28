import { Component } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';



@Component({
  selector: 'app-mot-de-passe-oublier',
  templateUrl: './mot-de-passe-oublier.component.html',
  styleUrl: './mot-de-passe-oublier.component.scss'
})
export class MotDePasseOublierComponent {

  forgotPasswordForm = new FormGroup({
    email: new FormControl('', [
      Validators.required,
      Validators.email
    ])
  });

  constructor() { }

  ngOnInit(): void {
  }

  onSubmit() {
    if (this.forgotPasswordForm.valid) {
      console.log('Formulaire valide');
      // Code pour envoyer la demande de réinitialisation du mot de passe
    } else {
      console.log('Formulaire non valide');
    }
  }

}