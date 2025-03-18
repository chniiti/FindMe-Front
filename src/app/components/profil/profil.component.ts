import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, FormArray, Validators } from '@angular/forms';
import { Router } from '@angular/router'; // Importer le service Router

@Component({
  selector: 'app-profil',
  templateUrl: './profil.component.html',
  styleUrls: ['./profil.component.scss']
})
export class ProfilComponent implements OnInit {
  // Existing properties...
  profileTitre: string = 'Titre';
  profileName: string = 'Nom et prénom';
  profileEmail: string = 'aaaa@aaaa.aaa';
  profilePhone: string = '+216 00000000';
  profileLinkedIn: string = 'Entrer lien de LinkedIn';
  profileLocation: string = 'Addresse';
  profileBirthDate: string = '...';
  profileDescription: string = 'Résumé professionnel'; 

  // Editing states
  isEditingContact: boolean = false;
  isEditingLocation: boolean = false;
  isEditingPersonal: boolean = false;
  isSavedContact: boolean = false;
  isSavedLocation: boolean = false;
  isSavedPersonal: boolean = false;
  isEditingTitle: boolean = false;
  isSavedTitre: boolean = false;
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

  // Existing functions...
  editBlock(block: string): void {
    if (block === 'contact') {
      this.isEditingContact = !this.isEditingContact;
      this.isSavedContact = false;
    } else if (block === 'location') {
      this.isEditingLocation = !this.isEditingLocation;
      this.isSavedLocation = false;
    } else if (block === 'personal') {
      this.isEditingPersonal = !this.isEditingPersonal;
      this.isSavedPersonal = false;
    }
  }

  editInfo(field: string): void {
    let newValue = prompt(`Veuillez entrer la nouvelle valeur pour ${field}`);
    if (newValue !== null) {
      if (field === 'Titre') {
        this.profileTitre = newValue;
      } else if (field === 'name') {
        this.profileName = newValue;
      } else if (field === 'birthdate') {
        this.profileBirthDate = newValue;
      } else if (field === 'description') {
        this.profileDescription = newValue;
      }
    }
  }

  // Fonction pour sauvegarder les modifications de chaque bloc
  saveBlock(block: string): void {
    if (block === 'Titre') {
      this.isSavedTitre = true;
      this.isEditingTitle = false;
    } else if (block === 'contact') {
      this.isSavedContact = true;
      this.isEditingContact = false;
    } else if (block === 'location') {
      this.isSavedLocation = true;
      this.isEditingLocation = false;
    } else if (block === 'personal') {
      this.isSavedPersonal = true;
      this.isEditingPersonal = false;
    }
  }

  // Fonction pour gérer l'upload de l'image
  onFileSelected(event: any) {
    const file = event.target.files[0];
    if (file && (file.type === 'image/jpeg' || file.type === 'image/png' || file.type === 'image/jpg')) {
      const reader = new FileReader();
      reader.readAsDataURL(file);
    } else {
      alert('Seules les images JPG, JPEG ou PNG sont autorisées.');
    }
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
