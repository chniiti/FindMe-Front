import { Component } from '@angular/core';

@Component({
  selector: 'app-model-cv',
  templateUrl: './model-cv.component.html',
  styleUrl: './model-cv.component.scss'
})
export class ModelCvComponent {

  // Données du CV
  cvData = {
    prenom: '',
    nom: '',
    email: '',
    telephone: '',
    adresse: '',
    ville: '',
    linkedin: '',
    
    resumeProfessionnel: '.',
    
    experiences: [{
      poste: '',
      entreprise: '',
      Client: '',
      dateDebut: '',
      dateFin: '',
      Equipe:'',
      TravailRealise:'',
      Evironnement:'',
      NomDuProjet:'',
      description: [
        ''
      ]
    }],
    
    formations: [{
      diplome: '',
      etablissement: '',
      dateDeDebut: '',
      dateDeFin: '',

    }],
    
    competences: [
      'Angular', 'TypeScript'
    ],
    
    langues: [{
      langue: '',
      niveau: ''
    }],
    
    certifications: [],
    centresInteret: []
  };

  // Templates disponibles
  templates = [
    {
      id: 1,
      name: 'Europass Classique',
      description: 'Format standard européen ',
      thumbnail: 'europass',
      selected: false
    },
    {
      id: 2,
      name: 'Moderne Pro Resume',
      description: 'Design contemporain avec sections claires',
      thumbnail: 'moderne',
      selected: false
    },
    {
      id: 3,
      name: 'Minimaliste Élégant',
      description: 'Style épuré pour une lecture facile',
      thumbnail: 'minimaliste',
      selected: false
    },
    {
      id: 4,
      name: 'Créatif Professionnel',
      description: 'Original tout en restant professionnel',
      thumbnail: 'creatif',
      selected: false
    }
  ];

  selectedTemplate: any = null;
  currentStep: 'selection' | 'form' | 'preview' = 'selection';

  // Méthodes
  selectTemplate(template: any): void {
    this.templates.forEach(t => t.selected = false);
    template.selected = true;
    this.selectedTemplate = template;
  }

  nextStep(): void {
    if (this.currentStep === 'selection' && this.selectedTemplate) {
      this.currentStep = 'form';
    } else if (this.currentStep === 'form') {
      this.currentStep = 'preview';
    }
  }

  prevStep(): void {
    if (this.currentStep === 'form') {
      this.currentStep = 'selection';
    } else if (this.currentStep === 'preview') {
      this.currentStep = 'form';
    }
  }



  generateCV(): void {
    console.log('CV généré:', {
      template: this.selectedTemplate,
      data: this.cvData
    });
    // Logique pour générer le PDF ou sauvegarder
  }
}