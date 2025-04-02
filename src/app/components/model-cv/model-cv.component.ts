import { Component } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { TemplateService } from '../../services/template.service';
import { Router } from '@angular/router';


@Component({
  selector: 'app-model-cv',
  templateUrl: './model-cv.component.html',
  styleUrls: ['./model-cv.component.scss']
})
export class ModelCvComponent {
  showConfirmation = false;

  constructor(private templateService: TemplateService, private router: Router){}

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

    // RxJS Subject to emit selected template
    private selectedTemplateSubject = new BehaviorSubject<any>(null);
    selectedTemplate$ = this.selectedTemplateSubject.asObservable();

  selectedTemplate: any = null;
  currentStep: 'selection' | 'preview' = 'selection';
  headerImageUrl = 'assets/images/Modele-cv/DPC-1-BLEU.PNG';


  // Données du CV Développeur
  cvDataDev = {
    user: {
      firstname: 'H',
      lastname: 'B'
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
    languages: [
      { name: 'Anglais', level: 'Intermédiaire' },
      { name: 'Français', level: 'Courant' }
    ]
  };

  // Données du CV DevOps
  cvDataDevOps = {
    user: {
      firstname: 'I',
      lastname: 'K'
    },
    title: 'Administrateur système linux et intégrateur Devops',
    experienceYears: 3,
    competences: {
      systemes: ['Debian (10,11,12)', 'Ubuntu (20.04 LTS, 22.04 LTS, 24.04 LTS)', 'RedHat(7,8,9)', 'CentOS(7,8,9)', 'Manjaro'],
      reseau: ['SSL/TLS', 'Fail2ban', 'ufw', 'SELinux', 'DNS', 'DHCP', 'SSH', 'FTP', 'Cert-Manager'],
      administration: ['Gestion des utilisateurs et groupes', 'Gestion des permissions', 'Gestion des process', 'Gestion des disques', 'Gestion des paquets', 'Gestion des réseaux', 'Configuration des Firewalls', 'Load Balancing (Ha proxy, Nginx)'],
      bdd: ['MySQL', 'MariaDB', 'PostgreSQL', 'MongoDB'],
      virtualisation: ['Docker', 'Vagrant', 'KVM', 'VirtualBox', 'VMWare', 'Proxmox', 'VM-Manager'],
      services: ['Nginx', 'Apache', 'MySQL', 'MariaDB', 'Postfix', 'OpenSSH', 'Haproxy', 'Tomcat-Apache'],
      devops: ['Ansible', 'Terraform', 'Vagrant', 'Git', 'AWS', 'Jenkins', 'Docker', 'Gitlab', 'Maven', 'Nexus', 'SonarQube', 'Kubernetes', 'Prometheus', 'Grafana', 'Gitlab CI/CD', 'Argo CD', 'elasticsearch'],
      scripting: ['Bash', 'Shell'],
      monitoring: ['Prometheus', 'Grafana', 'Nagios', 'elasticsearch']
    },
    educations: [
      {
        diploma: 'Certificat en réparation et installation de matériel Informatique',
        year: '2023'
      },
      {
        diploma: 'Certification en DevOps Tools',
        year: '2022'
      },
      {
        diploma: 'Certification en Kubernetes',
        year: '2022'
      }
    ],
    languages: [
      { name: 'Anglais', level: 'Professionnel' }
    ]
  };

  selectTemplate(template: any): void {
    this.templates.forEach(t => t.selected = false);
    template.selected = true;
    this.selectedTemplate = template;
    this.currentStep = 'preview';
    this.templateService.setSelectedTemplate(template); // Update the selected template

  }

  prevStep(): void {
    this.currentStep = 'selection';
  }

  generateCV(): void {
      this.router.navigateByUrl('/cv');
  }

  getFullName(): string {
    const data = this.selectedTemplate?.thumbnail === 'developpeur' ? this.cvDataDev : this.cvDataDevOps;
    return `${data.user?.firstname}.${data.user?.lastname}`;
  }

  getCurrentData(): any {
    return this.selectedTemplate?.thumbnail === 'developpeur' ? this.cvDataDev : this.cvDataDevOps;
  }

  
}