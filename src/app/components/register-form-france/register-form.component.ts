import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';


@Component({
  selector: 'app-register-form-france',
  templateUrl: './register-form.component.html',
  styleUrl: './register-form.component.scss'
})
export class RegisterFormComponentFrance implements OnInit {

  registerFormFrance: FormGroup;
  showPassword = false;
  showConfirmPassword = false;
  showPopup = false
  showJobVerificationPopup = false;

  constructor(private fb: FormBuilder, private router: Router) {
      this.registerFormFrance = this.fb.group({
        firstName: ['', Validators.required],
        lastName: ['', Validators.required],
        email: ['', [Validators.required, Validators.email]],
        country: ['France'],
        phoneNumber: ['', Validators.required],
        residenceType: ['', Validators.required],
        residenceCardNumber: ['', Validators.required],
        password: ['', Validators.required],
        confirmPassword: ['', Validators.required],
        jobIdentification: [false]
      });
  }

  ngOnInit(): void {
    
  }

  onSubmit() {
    if (this.registerFormFrance.valid) {
      console.log(this.registerFormFrance.value);
    } else {
      Object.keys(this.registerFormFrance.controls).forEach(key => {
        this.registerFormFrance.get(key)?.markAsTouched();
      });
    }
  }

  openPopup() {
    this.showPopup = true;
  }

  closePopup() {
    this.showPopup = false;
  }

  togglePasswordVisibility() {
    console.log("test")
    this.showPassword = !this.showPassword;
  }

  toggleConfirmPasswordVisibility() {
    this.showConfirmPassword = !this.showConfirmPassword;
  }
  navigateToVerifPage() {
    this.router.navigate(['/verif']);
  }

}
