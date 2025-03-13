import { Component, OnInit, ViewEncapsulation } from '@angular/core';
import { FormBuilder, FormGroup, FormArray, Validators } from '@angular/forms';

@Component({
  selector: 'app-information-cv',
  templateUrl: './information-cv.component.html',
  styleUrls: ['./information-cv.component.scss'],
  encapsulation: ViewEncapsulation.None
})
export class InformationCvComponent implements OnInit {
  form: FormGroup;
  activeStep = 1;
  currentPage = 1; // Ajout d'une propriété pour suivre la page courante dans l'étape
  steps = [
    { number: 1, description: 'Remplir CV' },
    { number: 2, description: 'Déposer Certificat & Diplôme' },
    { number: 3, description: 'Choisir un Modèle Beehive' },
    { number: 4, description: 'Sauvegarder CV Beehive' },
    { number: 5, description: 'Passer Coding Game' }
  ];

  constructor(private fb: FormBuilder) {
    this.form = this.fb.group({
      academicFormations: this.fb.array([]),
      technicalSkills: this.fb.group({
        markupLanguages: [''],
        programmingLanguages: [''],
        frameworks: [''],
        operatingSystems: [''],
        databases: [''],
        apis: [''],
        design: [''],
        methodology: [''],
        tools: ['']
      }),
      professionalExperiences: this.fb.array([]),
      languages: this.fb.array([])
    });
  }

  ngOnInit(): void {
    this.addAcademicFormation();
    this.addProfessionalExperience();
    this.addLanguage();
  }

  // Academic Formations
  get academicFormations(): FormArray {
    return this.form.get('academicFormations') as FormArray;
  }

  newAcademicFormation(): FormGroup {
    return this.fb.group({
      startDate: ['', Validators.required],
      endDate: ['', Validators.required],
      university: ['', Validators.required],
      diploma: ['', Validators.required],
    });
  }

  addAcademicFormation(): void {
    this.academicFormations.push(this.newAcademicFormation());
  }

  removeAcademicFormation(index: number): void {
    this.academicFormations.removeAt(index);
  }

  // Professional Experiences
  get professionalExperiences(): FormArray {
    return this.form.get('professionalExperiences') as FormArray;
  }

  newProfessionalExperience(): FormGroup {
    return this.fb.group({
      startDate: ['', Validators.required],
      endDate: ['', Validators.required],
      jobTitle: ['', Validators.required],
      projectName: [''],
      company: ['', Validators.required],
      description: ['']
    });
  }

  addProfessionalExperience(): void {
    this.professionalExperiences.push(this.newProfessionalExperience());
  }

  removeProfessionalExperience(index: number): void {
    this.professionalExperiences.removeAt(index);
  }

  // Languages
  get languages(): FormArray {
    return this.form.get('languages') as FormArray;
  }

  newLanguage(): FormGroup {
    return this.fb.group({
      language: ['', Validators.required],
      level: ['', Validators.required]
    });
  }

  addLanguage(): void {
    this.languages.push(this.newLanguage());
  }

  removeLanguage(index: number): void {
    this.languages.removeAt(index);
  }

  onSubmit(): void {
    if (this.form.valid) {
      console.log('Form Submitted', this.form.value);
      // Add your form submission logic here
    } else {
      console.log('Form is invalid');
      this.markAllAsTouched();
    }
  }

  private markAllAsTouched(): void {
    Object.values(this.form.controls).forEach(control => {
      if (control instanceof FormGroup || control instanceof FormArray) {
        control.markAllAsTouched();
      } else {
        control.markAsTouched();
      }
    });
  }

  goToStep(stepNumber: number): void {
    if (stepNumber >= 1 && stepNumber <= this.steps.length) {
      this.activeStep = stepNumber;
      this.currentPage = 1; // Réinitialiser la page à 1 lors du changement d'étape
    }
  }

  goToNextPage(): void {
    if (this.activeStep === 1 && this.currentPage === 1) {
      this.currentPage = 2;
    } else {
      this.goToStep(this.activeStep + 1)
    }
  }

  goToPreviousPage(): void {
    if (this.activeStep === 1 && this.currentPage === 2) {
      this.currentPage = 1;
    } else {
      this.goToStep(this.activeStep - 1)
    }
  }
}
