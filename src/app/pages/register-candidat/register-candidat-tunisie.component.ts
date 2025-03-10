import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';


@Component({
  selector: 'app-register-candidat-tunisie',
  templateUrl: './register-candidat-tunisie.component.html',
  styleUrl: './register-candidat-tunisie.component.scss'
})
export class RegisterCandidatTunisieComponent {
registerFormTunisie: FormGroup;
  showPassword = false;
  showConfirmPassword = false;
  showPopup = false;
  country = "";
  num="";
  showSuccessPopup = false; 
  close=false;
  constructor(private fb: FormBuilder, private route: ActivatedRoute, private router: Router) {
    // Initialize form group with country placeholder (will be updated in ngOnInit)
    this.registerFormTunisie = this.fb.group({
      firstName: ['', Validators.required],
      lastName: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      country: [''],  // country will be set dynamically in ngOnInit
      num:[''],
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
      this.num="+216"
    } else if (currentUrl.includes('register-france')) {
      this.country = 'France';
      this.num="+33"
    }

    // Update the country field in the form with the dynamically set value
    this.registerFormTunisie.patchValue({
      country: this.country
    });
  }

  onSubmit() {
    if (this.registerFormTunisie.valid) {
      console.log(this.registerFormTunisie.value);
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

  moveToNext(event: Event, nextInput: HTMLInputElement | null) {
    const input = event.target as HTMLInputElement;
    if (input.value.length === 1 && nextInput) {
      nextInput.focus();
    }
  }
  onClose() {
    this.showPopup =false;
  }
  openSuccessPopup() {
    this.showSuccessPopup = true;
  }
  navigateToVerifPage() {
    this.router.navigate(['/verif']);
  }
}