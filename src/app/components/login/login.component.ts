import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthenticationRequest } from '../../models/auth.model';
import { AutService } from '../../services/aut.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})
export class LoginComponent {
  login: FormGroup;
  showPassword = false;


  constructor(private fb: FormBuilder, private router: Router, private authService: AutService) {
      this.login = this.fb.group({

        email: ['', [Validators.required, Validators.email]],
        password: ['', Validators.required],
      });
  }

  ngOnInit(): void {
  }
  onSubmit() {
    if (this.login.valid) {
      const credentials: AuthenticationRequest = {
        email: this.login.get('email')?.value,
        password: this.login.get('password')?.value
      };

      this.authService.authenticate(credentials).subscribe(
        (response: any) => {
          console.log(response);
          // Save token if returned
          if (response.token) {
            localStorage.setItem('token', response.token);
          }
          // Navigate to protected route or home page
          this.router.navigate(['/acceuil-find-me']);
        },
        (error) => {
          console.error('Authentication failed:', error);
          // Handle authentication failure (e.g., show error message)
        }
      );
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
  
  navigate(){
    this.router.navigate(['/acceuil-find-me'])
  }

}

