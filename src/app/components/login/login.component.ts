import { Component} from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ApiRoutingServiceUserAuth } from '../../services/api-routing-userJson.service';
import { Router } from '@angular/router';
import { JwtHelperService } from '@auth0/angular-jwt';
import { CvService } from '../../services/cv.service';
import { Cv } from '../../_model/Cv';
@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})
export class LoginComponent {
  login: FormGroup;
  showPassword = false;
  private jwtHelper = new JwtHelperService();

  constructor(private fb: FormBuilder,private apiRoutingService: ApiRoutingServiceUserAuth,private router: Router,private cvService: CvService,  ) {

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
            console.log("🔍 Token décodé:", decodedToken);  // ✅ Vérifier le contenu du token
            
            const role = decodedToken.role;
            const userId = decodedToken.userId;
            const email = decodedToken.email;
  
            if (!userId) {
              console.error("⚠️ Erreur: userId est indéfini !");
              return;
            }
  
            localStorage.setItem("role", role);
            localStorage.setItem("email", email);
            localStorage.setItem("userId", userId.toString());

            this.router.navigate(['/cv-manuelle']);
  
            console.log(`Login réussi: userId=${userId}, rôle=${role}`);
  
            // Vérifier si un CV existe avant de le créer
            this.cvService.getCvByUserId(userId).subscribe(
              (cv) => {
                if (!cv) {
                  console.log("🆕 Aucune CV trouvé, création en cours...");
                  this.createEmptyCv(userId, role);
                } else {
                  console.log("✅ CV déjà existant, aucune création nécessaire.");
                  this.redirectUser(role);
                }
              },
              (error) => {
                console.error('❌ Erreur lors de la vérification du CV:', error);
                this.createEmptyCv(userId, role); // Si erreur, tenter de créer un CV
              }
            );
          } else {
            console.log('❌ Aucun token trouvé.');
          }
        },
        error => {
          console.error('❌ Erreur lors de l\'authentification:', error);
        }
      );
    } else {
      Object.keys(this.login.controls).forEach(key => {
        this.login.get(key)?.markAsTouched();
      });
    }
  }
  

  private createEmptyCv(userId: number, role: string) {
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
          dateDebut: "",
          dateFin: ""
        }
      ],
      experiences: [
        {
          entreprise: '',
          dateDebut: "",
          dateFin: "",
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
    
  
    console.log("🟢 CV envoyé JSON:", JSON.stringify(emptyCv));

  
    this.cvService.createCv(userId, emptyCv).subscribe(
      (response) => {
        console.log('✅ CV vide créé avec succès:', response);
        this.redirectUser(role);
      },
      (error) => {
        console.error('❌ Erreur lors de la création du CV:', error);
      }
    );
  }
  
  
  
            // Redirection en fonction du rôle
  private redirectUser(role: string) {
    switch (role) {
      case 'CANDIDAT':
        this.router.navigate(['/sidebar-header-pages']).then(() => {
          window.location.reload();
        });
        break;
      case 'INGENIEUR_AFFAIRE':
        this.router.navigate(['/ing']).then(() => {
          window.location.reload();
        });;
        break;
      case 'SUPERADMIN':
        this.router.navigate(['/dashboard']).then(() => {
          window.location.reload();
        });;
        break;
      default:
        console.warn('Rôle inconnu. Redirection vers /login.');
        this.router.navigate(['/login']);
        break;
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

