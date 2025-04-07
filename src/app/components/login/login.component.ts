import { Component} from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ApiRoutingServiceUserAuth } from '../../services/api-routing-userJson.service';
import { Router } from '@angular/router';
import { JwtHelperService } from '@auth0/angular-jwt';
import { CvService } from '../../services/cv.service';
import { Cv } from '../../_model/Cv';
import { AuthService } from '../../services/auth.service';
@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})
export class LoginComponent {
  login: FormGroup;
  showPassword = false;
  private jwtHelper = new JwtHelperService();

  constructor(private fb: FormBuilder,private apiRoutingService: ApiRoutingServiceUserAuth,private authService: AuthService ,private router: Router,private cvService: CvService,  ) {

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
  onSubmit(): void {
    if (this.login.valid) {
      const { email, password } = this.login.value;

      this.apiRoutingService.requestApi('/api/v1/users/authenticate', { email, password }).subscribe(
        (response: any) => {
          const token = response.token;
          if (!token) {
            console.error('❌ Token manquant dans la réponse !');
            return;
          }

          // Stocker uniquement le token
          localStorage.setItem('token', token);
          console.log('📦 Token stocké :', token);

          const decodedToken = this.authService.getDecodedToken();
          const userId = decodedToken?.userId;
          const role = decodedToken?.role;

          if (!userId || !role) {
            console.error('❌ Données manquantes dans le token !');
            return;
          }

          console.log('✅ Token décodé :', decodedToken);

          // Vérifier si un CV existe
          this.cvService.getCvByUserId(userId).subscribe(
            (cv) => {
              if (!cv) {
                console.log('🆕 Aucun CV trouvé, création...');
                this.createEmptyCv(userId);
              }
              this.redirectUser(role);
            },
            (err) => {
              console.warn('⚠️ Erreur vérification CV, tentative de création...');
              this.createEmptyCv(userId);
              this.redirectUser(role);
            }
          );
        },
        (error) => {
          console.error('❌ Erreur d\'authentification :', error);
        }
      );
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
  }

  togglePasswordVisibility(): void {
    this.showPassword = !this.showPassword;
  }

  navigate(): void {
    this.router.navigate(['/sidebar-header-pages']);
  }
}

