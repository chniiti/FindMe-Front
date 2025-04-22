import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { JwtHelperService } from '@auth0/angular-jwt';
import { CvService } from '../../services/cv.service';
import { Cv } from '../../_model/Cv';
import { AuthService } from '../../services/auth.service';
import { ApiRoutingServiceUser } from '../../services/api-routing-user.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})
export class LoginComponent {
  login: FormGroup;
  showPassword = false;
  private jwtHelper = new JwtHelperService();
  authErrorMessage: string | null = null;

  constructor(
    private fb: FormBuilder,
    private apiRoutingService: ApiRoutingServiceUser,
    private authService: AuthService,
    private router: Router,
    private cvService: CvService
  ) {
    this.login = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required],
    });
  }

  ngOnInit(): void {}

  private isTokenExpired(token: string): boolean {
    return this.jwtHelper.isTokenExpired(token);
  }

  private decodeToken(token: string): any {
    return this.jwtHelper.decodeToken(token);
  }

  onSubmit(): void {
    if (this.login.valid) {
      const { email, password } = this.login.value;
      const lowercaseEmail = email.toLowerCase();

      this.apiRoutingService.requestLoginApi('/authenticate', { email: lowercaseEmail, password }).subscribe({
        next: (response: any) => {
          const token = response.token;
          if (!token) {
            this.authErrorMessage = "Token manquant dans la réponse !";
            return;
          }

          // Login and notify auth state change
          this.authService.login(token, password);

          // Optional: notify profile update if needed
          this.authService.notifyProfileUpdate();

          const role = this.authService.getRole();
          this.redirectUser(role || '');
          this.authErrorMessage = null;
        },
        error: (error) => {
          let errorMessage = "Erreur inconnue lors de l'authentification.";
          if (error.error && error.error.error) {
            errorMessage = error.error.error;
          } else if (error.message) {
            errorMessage = error.message;
          }
          this.authErrorMessage = errorMessage;
        }
      });
    } else {
      Object.keys(this.login.controls).forEach((key) => {
        this.login.get(key)?.markAsTouched();
      });
    }
  }

  private createEmptyCv(userId: number): void {
    const emptyCv: Cv = {
      userId,
      competences: [
        {
          langageBallsage: '',
          languageProgrammation: '',
          framework: '',
          bibliotheque: '',
          api: '',
          db: '',
          systemExploitation: '',
          conception: '',
          methodologie: '',
          designPattern: '',
          architechture: '',
          outils: ''
        }
      ],
      educations: [
        {
          university: '',
          diplome: '',
          dateDebut: '',
          dateFin: ''
        }
      ],
      experiences: [
        {
          entreprise: '',
          dateDebut: '',
          dateFin: '',
          poste: '',
          nomProjet: '',
          client: '',
          equipe: '',
          description: '',
          travailRealise: '',
          environnement: ''
        }
      ],
      langues: [
        {
          name: '',
          niveau: ''
        }
      ]
    };

    this.cvService.createCv(userId, emptyCv).subscribe(
      (response) => {
        console.log('✅ CV vide créé avec succès:', response);
      },
      (error) => {
        console.error('❌ Erreur lors de la création du CV:', error);
      }
    );
  }

  private redirectUser(role: string): void {
    console.log('🔄 Redirection en cours pour rôle:', role);

    switch (role) {
      case 'CANDIDAT':
        this.router.navigate(['/cv']);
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
  }

  togglePasswordVisibility(): void {
    this.showPassword = !this.showPassword;
  }
}
