import { Component} from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ApiRoutingServiceUserAuth } from '../../services/api-routing-userJson.service';
import { Router } from '@angular/router';
import { JwtHelperService } from '@auth0/angular-jwt';
@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})
export class LoginComponent {
  login: FormGroup;
  showPassword = false;
  private jwtHelper = new JwtHelperService();

  constructor(private fb: FormBuilder,private apiRoutingService: ApiRoutingServiceUserAuth,private router: Router, ) {

      this.login = this.fb.group({

        email: ['', [Validators.required, Validators.email]],
        password: ['', Validators.required],
      });
  }

  ngOnInit(): void {
  }

  private isTokenExpired(token: string): boolean {
    return this.jwtHelper.isTokenExpired(token);
  }
  private decodeToken(token: string): any {
    return this.jwtHelper.decodeToken(token);
  }
  onSubmit() {
    if (this.login.valid) {
      const email = this.login.get('email')!.value;
      const password = this.login.get('password')!.value;
      console.log('Sending password reset request for:', email,password);
      this.apiRoutingService.requestApi('/api/v1/users/authenticate', { email,password }).subscribe(
        (response:any) => {
          localStorage.setItem("token", response.token);
            const token = localStorage.getItem('token');
            if (token) {
              const role=this.decodeToken(token).role;
              const email=this.decodeToken(token).email;
              localStorage.setItem("role", role);
              localStorage.setItem("email", email);
              this.router.navigate(['/acceuil-find-me']).then(() => {
                window.location.reload();
              });
            } else {
              console.log('No token found');
            }
          
           // Store token in localStorage
        },
        error => {
          console.error('Error sending password reset request:', error);
        }
      );
      
      console.log(this.login.value);
    } else {
      Object.keys(this.login.controls).forEach(key => {
        this.login.get(key)?.markAsTouched();
      });
    }}



  togglePasswordVisibility() {
    console.log("test")
    this.showPassword = !this.showPassword;
  }
  
  navigate(){
    this.router.navigate(['/acceuil-find-me'])
  }

}

