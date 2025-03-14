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
      
      this.apiRoutingService.requestApi('/api/v1/users/authenticate', { email, password }).subscribe(
        (response: any) => {
          localStorage.setItem("token", response.token);
          const token = localStorage.getItem('token');
  
          if (token) {
            const decodedToken = this.decodeToken(token);
            const role = decodedToken.role;
            const email = decodedToken.email;
            
            localStorage.setItem("role", role);
            localStorage.setItem("email", email);
  
            console.log(`Login réussi: ${email}, rôle: ${role}`);
  
            // Redirection en fonction du rôle
            switch (role) {
              case 'CANDIDAT':
                this.router.navigate(['/sidebar-header-pages']);
                break;
              case 'INGENIEUR_AFFAIRE':
                this.router.navigate(['/ing']);
                break;
              case 'SUPERADMIN':
                this.router.navigate(['/dashboard']);
                break;
              default:
                console.warn('Rôle inconnu. Redirection vers /login.');
                this.router.navigate(['/login']);
                break;
            }
          } else {
            console.log('Aucun token trouvé.');
          }
        },
        error => {
          console.error('Erreur lors de l\'authentification:', error);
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
    this.router.navigate(['/sidebar-header-pages'])
  }

}

