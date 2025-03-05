import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})
export class LoginComponent {
  login: FormGroup;
  showPassword = false;


  constructor(private fb: FormBuilder) {
      this.login = this.fb.group({

        email: ['', [Validators.required, Validators.email]],
        password: ['', Validators.required],
      });
  }

  ngOnInit(): void {
  }

  onSubmit() {
    if (this.login.valid) {
      console.log(this.login.value);
    } else {
      Object.keys(this.login.controls).forEach(key => {
        this.login.get(key)?.markAsTouched();
      });
    }
  }


  togglePasswordVisibility() {
    console.log("test")
    this.showPassword = !this.showPassword;
  }


}

