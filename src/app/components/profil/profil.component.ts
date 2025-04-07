import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, FormArray, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { CarteProfilCandiatComponent } from "../carte-profil-candiat/carte-profil-candiat.component";
import { ListDocumentComponent } from "../list-document/list-document.component"; // Importer le service Router

@Component({
  selector: 'app-profil',
  templateUrl: './profil.component.html',
  styleUrls: ['./profil.component.scss'],
})
export class ProfilComponent implements OnInit {
  

  showAcademicPopup: boolean = false; // New property for the popup

  // Form for Academic Formations
  form: FormGroup;

  // Language popup properties
  showLanguagePopup: boolean = false;
  languageForm: FormGroup;
  languages: string[] = ['Français', 'Anglais', 'Espagnol', 'Allemand', 'Italien'];

  // Professional Experience popup properties
  showProfessionalExperiencePopup: boolean = false;
  professionalExperienceForm: FormGroup;

  constructor(private fb: FormBuilder, private router: Router) {
    this.form = this.fb.group({
      academicFormations: this.fb.array([])
    });

    // Initialize language form
    this.languageForm = this.fb.group({
      language: ['', Validators.required],
      level: ['', Validators.required]
    });

    // Initialize professional experience form
    this.professionalExperienceForm = this.fb.group({
      professionalExperiences: this.fb.array([])
    });
  }

  ngOnInit(): void {
    // Initialize with at least one academic formation
    this.addAcademicFormation();
  }

  // Academic Formations
  get academicFormations(): FormArray {
    return this.form.get('academicFormations') as FormArray;
  }

  newAcademicFormation(): FormGroup {
    return this.fb.group({
      dateDebut: ['', Validators.required],
      dateFin: ['', Validators.required],
      university: ['', Validators.required],
      diplome: ['', Validators.required]
    });
  }

  addAcademicFormation(): void {
    this.academicFormations.push(this.newAcademicFormation());
  }

  removeAcademicFormation(index: number): void {
    this.academicFormations.removeAt(index);
  }

  // Function to open the popup
  openAcademicPopup() {
    this.showAcademicPopup = true;
  }

  // Function to close the popup
  closeAcademicPopup() {
    this.showAcademicPopup = false;
  }

  // Fonction pour déclencher l'upload de l'image
  triggerFileInput() {
    const fileInput = document.getElementById('fileInput') as HTMLInputElement;
    fileInput?.click();
  }

  showSkillsPopup: boolean = false;

  skills: any = {
      markupLanguages: '',
      programmingLanguages: '',
      frameworks: '',
      libraries: '',
      apis: '',
      databases: '',
      operatingSystems: '',
      design: '',
      methodologies: '',
      designPatterns: '',
      architecture: '',
      tools: ''
  };

    // New function to open the Skills popup
    openSkillsPopup() {
      this.showSkillsPopup = true;
    }

    // New function to close the Skills popup
    closeSkillsPopup() {
        this.showSkillsPopup = false;
    }

    // Language popup functions
    openLanguagePopup() {
      this.showLanguagePopup = true;
    }

    closeLanguagePopup() {
      this.showLanguagePopup = false;
      this.languageForm.reset();
    }

  // Save language data
  saveLanguage() {
    if (this.languageForm.valid) {
      const languageData = this.languageForm.value;
      console.log('Language added:', languageData);
      this.closeLanguagePopup();
    } else {
      alert('Please fill in all fields.');
    }
  }

  openProfessionalExperiencePage(): void {
    this.router.navigate(['/popup-carriere-professionnel']); // Rediriger vers la route souhaitée
  }

}
