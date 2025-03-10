import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-register-candidat-tunisie',
  templateUrl: './register-candidat-tunisie.component.html',
  styleUrls: ['./register-candidat-tunisie.component.scss']
})
export class RegisterCandidatTunisieComponent {
  registerFormTunisie: FormGroup;
  showPassword = false;
  showConfirmPassword = false;
  showPopup = false;
  country = '';
  num = '+216';
  showSuccessPopup = false;
  close = false;

  // OTP Variables
  otp1: string = '';
  otp2: string = '';
  otp3: string = '';
  otp4: string = '';
  otp5: string = '';
  otp6: string = '';

  constructor(private fb: FormBuilder, private route: ActivatedRoute, private router: Router) {
    // Initialize form group
    this.registerFormTunisie = this.fb.group({
      firstName: ['', Validators.required],
      lastName: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      country: [''],
      num: [''],
      phoneNumber: ['', Validators.required],
      residenceType: ['', Validators.required],
      residenceCardNumber: ['', Validators.required],
      password: ['', Validators.required],
      confirmPassword: ['', Validators.required],
      jobIdentification: [false]
    });
  }

  ngOnInit(): void {
    const currentUrl = this.router.url;

    // Determine country based on the URL
    if (currentUrl.includes('register-tunisie')) {
      this.country = 'Tunisie';
      this.num = '+216';
    } else if (currentUrl.includes('register-france')) {
      this.country = 'France';
      this.num = '+33';
    }

    // Update the country field in the form with the dynamically set value
    this.registerFormTunisie.patchValue({
      country: this.country,
      num: this.num
    });
  }

  // Concatenate OTP values into a single string
  get otpString(): string {
    return `${this.otp1}${this.otp2}${this.otp3}${this.otp4}${this.otp5}${this.otp6}`;
  }

  moveToNext(event: Event, nextInput: HTMLInputElement | null) {
    const input = event.target as HTMLInputElement;
    if (input.value.length === 1 && nextInput) {
      nextInput.focus();
    }
  }

  onSubmit() {
    if (this.registerFormTunisie.valid && this.otpString) {
      console.log(this.registerFormTunisie.value);
      console.log('OTP:', this.otpString); // Print the concatenated OTP string
      this.openSuccessPopup() 
    } else {
      Object.keys(this.registerFormTunisie.controls).forEach(key => {
        this.registerFormTunisie.get(key)?.markAsTouched();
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
    this.showPassword = !this.showPassword;
  }

  toggleConfirmPasswordVisibility() {
    this.showConfirmPassword = !this.showConfirmPassword;
  }

  onClose() {
    this.showPopup = false;
  }

  openSuccessPopup() {
    this.showSuccessPopup = true;
  }

  navigateToVerifPage() {
    this.router.navigate(['/verif']);
  }
}
