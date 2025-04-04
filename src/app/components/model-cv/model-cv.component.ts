import { Component, OnInit } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { TemplateService } from '../../services/template.service';
import { Router } from '@angular/router';
import { ApiRoutingServiceUser } from '../../services/api-routing-user.service';
import { HttpParams } from '@angular/common/http';
import { CvService } from '../../services/cv.service';

interface Language {
  name: string;
  level: string;
}

@Component({
  selector: 'app-model-cv',
  templateUrl: './model-cv.component.html',
  styleUrls: ['./model-cv.component.scss']
})
export class ModelCvComponent implements OnInit {
  showConfirmation = false;
  userData: any;
  selectedTemplate: any = null;
  currentStep: 'selection' | 'preview' = 'selection';
  headerImageUrl = 'assets/images/Modele-cv/DPC-1-BLEU.PNG';

  templates = [
    {
      id: 1,
      name: 'Développeur Full Stack',
      description: 'Modèle pour développeurs Java/JEE',
      thumbnail: 'developpeur',
      selected: false,
      headerImage: 'assets/images/Modele-cv/DPC-1-BLEU.PNG'
    },
    {
      id: 2,
      name: 'Administrateur DevOps',
      description: 'Modèle pour profils systèmes et DevOps',
      thumbnail: 'devops',
      selected: false,
      headerImage: 'assets/images/Modele-cv/DPC-2-GOLD.PNG'
    }
  ];

  private selectedTemplateSubject = new BehaviorSubject<any>(null);
  selectedTemplate$ = this.selectedTemplateSubject.asObservable();

  constructor(
    private templateService: TemplateService,
    private router: Router,
    private apiRoutingServiceUser: ApiRoutingServiceUser,
    private cvService: CvService
  ) {}

  ngOnInit(): void {
    const email = localStorage.getItem("email");
    const userId = Number(localStorage.getItem("userId"));
    
    if (email) {
      this.loadUser(email);
    }
    
    if (userId) {
      this.loadCv(userId);
    }
  }

  private loadUser(email: string): void {
    this.apiRoutingServiceUser.requestGetApi(
      '/find-user-by-email', 
      new HttpParams().set('email', email)
    ).subscribe({
      next: (response) => {
        this.userData = response;
        this.updateCvDataWithUserInfo();
      },
      error: (error) => {
        console.error('Failed to get user information:', error);
      }
    });
  }

  private loadCv(userId: number): void {
    this.cvService.getCvByUserId(userId).subscribe({
      next: (response) => {
        console.log('CV loaded:', response);
        if (response?.langues) {
          const languages: Language[] = response.langues.map((lang: any) => ({
            name: lang.name,
            level: lang.niveau
          }));
          
          // Update languages in both templates
          this.cvDataDev.languages = [...languages];
          // this.cvDataDevOps.languages = [...languages];
        }
      },
      error: (error) => console.error('Error loading CV:', error)
    });
  }

  private updateCvDataWithUserInfo(): void {
    if (this.userData) {
      this.cvDataDev.user = {
        firstname: this.userData.firstName,
        lastname: this.userData.lastName
      };
      
      this.cvDataDevOps.user = {
        firstname: this.userData.firstName,
        lastname: this.userData.lastName,
        address: this.cvDataDevOps.user.address, // Keep existing address
        phone: this.cvDataDevOps.user.phone,     // Keep existing phone
        email: this.userData.email || this.cvDataDevOps.user.email, // Use API email or fallback
        linkedin: this.cvDataDevOps.user.linkedin, // Keep existing linkedin
        github: this.cvDataDevOps.user.github    // Keep existing github
      };
    }
  }

  // CV Data
  cvDataDev = {
    user: {
      firstname: '',
      lastname: ''
    },
    title: 'Développeur Java, JEE',
    experienceYears: 3,
    competences: {
      developpement: ['Java', 'JEE', 'HTML', 'CSS', 'Typescript', 'Spring boot', 'Spring Security', 'API REST', 'SOAP'],
      bdd: ['MySQL', 'PostgreSQL'],
      integration: ['GIT', 'GITLAB', 'GITHUB'],
      methodes: ['Agile', 'Scrum'],
      outils: ['VS Code', 'Postman', 'Eclipse', 'IntelliJ', 'Swagger']
    },
    projets: [
      {
        name: 'CVThèque',
        description: 'Développement d\'une plateforme en ligne permettant aux candidats de déposer facilement leur CV'
      },
      {
        name: 'SMARTSCHOOL',
        description: 'Application web pour gérer des établissements primaires pédagogiques et administratifs'
      }
    ],
    experiences: [
      {
        position: 'Ingénieur Full Stack',
        company: 'Digital Power Consulting',
        period: 'Déc. 2021 - présent',
        description: 'Développement d\'applications web full stack',
        projects: [
          {
            name: 'CVThèque',
            description: 'Plateforme de gestion de CV en ligne',
            technologies: 'Angular, Spring Boot, MySQL'
          }
        ]
      }
    ],
    educations: [
      {
        diploma: 'Diplôme d\'ingénieur en Informatique',
        institution: 'Ecole Supérieure d\'Ingénierie et de Technologies Tunis',
        year: 'Depuis 2022'
      },
      {
        diploma: 'Licence Fondamentale en science de L\'informatique',
        institution: 'ISTIC',
        year: '2022'
      },
      {
        diploma: 'Etude préparatoires à l\'ingénierie en mathématique et en physique',
        institution: 'IPEIN',
        year: '2019'
      }
    ],
    languages: [] as Language[] // Initialize as empty array
  };

  cvDataDevOps = {
    user: {
      firstname: 'Sabrine',
      lastname: 'Chaffai',
      email: 'sabrine.chaffai@dipower.fr',
      phone: '01 73 16 72 77',
      address: '',
      linkedin: '',
      github: ''
    },
    title: 'Développeur Full Stack PHP-Laravel-Javascript',
    profil: `Développeur Full Stack avec plus de 4 ans d'expérience en PHP, Laravel, JavaScript, et divers frameworks. Expertise en migration de plateformes, développement d'APIs, et gestion de bases de données.`,
    competences: {
      langages_balisage: ['HTML5', 'XML'],
      programmation: ['PHP5', 'PHP7', 'PHP8', 'JavaScript', 'Java', 'Node.js'],
      frameworks: [
        'Laravel',
        'PHPUnit',
        'REST API',
        'AUTH',
        'Symfony',
        'API Platform',
        'Bootstrap',
        'CSS3',
        'Angular',
        'Zend'
      ],
      bibliotheques: ['ReactJs', 'PDFJs', 'Ajax', 'jQuery', 'FullCalendar', 'Axios'],
      api: [
        'REST (Google, Facebook, Firebase, Tableau, Payment Gateway, SMS, CloudConvert, Monetico)',
        'GRAPH (SharePoint API)',
        'SOAP'
      ],
      base_donnees: ['MySQL', 'SQLite', 'PostgreSQL', 'MongoDB', 'Firebase'],
      systeme_exploitation: ['Windows', 'Ubuntu', 'macOS'],
      conception: ['UML'],
      methodologies: ['Agile Scrum'],
      design_patterns: ['MVC', 'SOLID'],
      architectures: ['MVC', 'Microservice'],
      outils: [
        'Git',
        'GitHub',
        'Bitbucket',
        'SVN',
        'CodeCommit AWS',
        'JIRA',
        'MySQL Workbench',
        'Composer',
        'NPM',
        'VSCode',
        'PHPStorm',
        'MAMP',
        'XAMPP',
        'FileZilla',
        'Docker'
      ]
    },
    languages: [
      { name: "Anglais", level: "Technique" }
    ],
    educations: [
      {
        diploma: "Licence développement des systèmes d'Informations",
        institution: "Institut Supérieur des études Technologiques",
        year: "2018"
      }
    ],
    experiences: [
      {
        position: "Développeur Full Stack Javascript, PHP, Laravel, React",
        company: "Nostatik Media",
        period: "Décembre 2021 - Présent",
        projects: [
          {
            name: "Migration de la plateforme web Symmetryk de Javascript vers React",
            description:
              `- Découpage des interfaces en composants indépendants.
               - Migration des interfaces utilisateurs (Authentification, Création fichier PDF, …).
               - Migration du module Digital Assets utilisant Tree-React.
               - Amélioration de l'expérience utilisateur avec mises à jour dynamiques.
               - Implémentation du rendu virtuel et du chargement progressif.`,
            environment:
              "Laravel 9, Javascript, Axios, React 18, Tailwind CSS, Docker, GIT, JIRA, PHPStorme, Redux"
          },
          {
            name:
              "Sub-file : Conception et développement du module sub-file pour la génération de fichiers PDF",
            description:
              `- Identification des fonctionnalités clés et cas d'utilisation.
               - Conception du modèle de données.
               - Création d'APIs REST pour gérer les fichiers PDF et Office.
               - Développement de webservices pour sauvegarder les fichiers PDF (MySQL).
               - Implémentation de fonctionnalités comme zoom et recherche dans les PDF.`,
            environment:
              "Laravel, Javascript, Axios, Webpack, Bootstrap 5, Docker, MySQL, Lambda AWS"
          },
          {
            name:
              "SharePoint API : Intégration du module SharePoint avec GRAPH et REST APIs",
            description:
              `- Définition des objectifs et exigences avec les parties prenantes.
               - Synchronisation entre Symmetryk et SharePoint (Laravel + REST API).
               - Développement de notifications en temps réel (WEB/IOS).`,
            environment:
              "Laravel, Javascript, Axios, Webpack, Bootstrap 5, Docker, MySQL"
          }
        ]
      },
      {
        position: "Développeur Web Full Stack Symfony , Zend , Angular",
        company: "SF Technologie",
        period: "Décembre 2019 – Octobre 2021",
        projects: [
          {
            name:
              "Migration de la plateforme SobFlous vers Angular",
            description:
              `- Analyse et planification de la migration.
               - Découpage des interfaces en composants Angular.
               - Migration des interfaces utilisateurs.`,
            environment:
              "Symfony, Javascript, Angular 11 , API REST"
          },
          {
            name:
              "Ajout d’une solution de paiement par carte bancaire pour SobFlous",
            description:
              `- Conception et développement du module de paiement par carte bancaire.
               - Intégration des mécanismes de sécurité.`,
            environment:
              "Symfony , Zend , GIT"
          }
          // Add other SF Technologie projects here...
        ]
      },
      // Add other experiences here...
    ]
  };
  
  selectTemplate(template: any): void {
    this.templates.forEach(t => t.selected = false);
    template.selected = true;
    this.selectedTemplate = template;
    this.currentStep = 'preview';
    
    this.selectedTemplate.cvData = template.thumbnail === 'developpeur' 
      ? this.cvDataDev 
      : this.cvDataDevOps;
      
    this.templateService.setSelectedTemplate(template);
  }

  prevStep(): void {
    this.currentStep = 'selection';
  }

  generateCV(): void {
    this.router.navigateByUrl('/cv');
  }

  getFullName(): string {
    const data = this.selectedTemplate?.thumbnail === 'developpeur' 
      ? this.cvDataDev 
      : this.cvDataDevOps;
    return `${data.user?.firstname} ${data.user?.lastname}`;
  }

  getCurrentData(): any {
    return this.selectedTemplate?.thumbnail === 'developpeur' 
      ? this.cvDataDev 
      : this.cvDataDevOps;
  }
}