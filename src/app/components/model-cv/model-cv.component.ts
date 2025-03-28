import { Component, OnInit } from '@angular/core';
import { CvService } from '../../services/cv.service';
import { Cv } from '../../_model/Cv';
import { User } from '../../_model/User';


@Component({
  selector: 'app-model-cv',
  templateUrl: './model-cv.component.html',
  styleUrl: './model-cv.component.scss'
})
export class ModelCvComponent implements OnInit {

  // Initialize the CV data object
  cvData: Cv | null = null;
  users: User []=[];

  constructor(private cvService: CvService) { }

  ngOnInit(): void {
    // Retrieve userId from localStorage (make sure it's stored under the correct key)
    const userId = localStorage.getItem('userId'); // Adjust the key if necessary

    // Check if userId exists in localStorage
    if (userId) {
      // If userId exists, fetch the CV data using the CvService
      this.cvService.getCvByUserId(Number(userId)).subscribe(
        (cv) => {
          this.cvData = cv;
          console.log(this.cvData); // Log the data to check the structure
        },
        (error) => {
          console.error('Error fetching CV:', error);
        }
      );
    } else {
      // If userId does not exist in localStorage, you can handle it accordingly.
      console.error('User ID not found in localStorage.');
      // Optionally, you could redirect the user to the login page:
      // this.router.navigate(['/login']);
    }
  }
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
    this.nextStep();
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