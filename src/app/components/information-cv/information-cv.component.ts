import { Component, Inject, OnInit, PLATFORM_ID } from '@angular/core';
import { FormBuilder, FormGroup, FormArray, Validators } from '@angular/forms';
import { Cv } from '../../_model/Cv';
import { CvService } from '../../services/cv.service';
import { isPlatformBrowser } from '@angular/common';
import { jsPDF } from 'jspdf';
import { PdfService } from '../../services/pdf.service';



@Component({
  selector: 'app-information-cv', 
  templateUrl: './information-cv.component.html',
  styleUrls: ['./information-cv.component.scss']
})
export class InformationCvComponent implements OnInit {
  form: FormGroup;
  activeStep = 1;
  currentPage = 1;
  userId: number | null = null;
  idCv: number | null = null;

  steps = [
    { number: 1, description: 'Remplir CV' },
    { number: 2, description: 'Déposer Certificat & Diplôme' },
    { number: 3, description: 'Choisir un Modèle Beehive' },
    { number: 4, description: 'Sauvegarder CV Beehive' },
    { number: 5, description: 'Passer Coding Game' }
  ];

  constructor(private fb: FormBuilder, private cvService: CvService,@Inject(PLATFORM_ID) private platformId: object, private pdfService: PdfService) {
    this.form = this.fb.group({
      academicFormations: this.fb.array([]),
      professionalExperiences: this.fb.array([]),
      languages: this.fb.array([]),
      technicalSkills: this.fb.group({
        langageBallsage: [''],
        languageProgrammation: [''],
        framework: [''],
        bibliotheque: [''],
        api: [''],
        db: [''],
        systemExploitation: [''],
        conception: [''],
        methodologie: [''],
        designPattern: [''],
        architechture: [''],
        outils: ['']
      })
    });
  }

   ngOnInit(): void {
     if (isPlatformBrowser(this.platformId)) {
       const storedUserId = localStorage.getItem("userId");
       
       if (!storedUserId ) {
         console.error("❌ UserId non trouvé dans localStorage !");
         return;
       }
       
       this.userId = Number(storedUserId);
       console.log("✅ UserId récupéré :", this.userId);
       this.loadCv();
     } else {
       console.log("Environnement serveur, localStorage non disponible");
     }
   }
  

  // 🔹 Charger le CV par userId
  loadCv(): void {
    if (!this.userId) return;
  
    this.cvService.getCvByUserId(this.userId).subscribe(
      (cv) => {
        if (cv) {
          this.idCv = cv.id_cv ?? 0;  // 🔹 Utilisation correcte de `id_cv`, avec valeur par défaut
          localStorage.setItem("id_cv", String(this.idCv));  // 🔹 Correction ici
          this.populateForm(cv);
        }
      },
      (error) => console.error('❌ Erreur lors du chargement du CV:', error)
    );
  }
  

  // 🔹 Remplir le formulaire avec les données du CV
  populateForm(cv: Cv): void {
    cv.educations.forEach((edu) => this.addAcademicFormation(edu));
    cv.experiences.forEach((exp) => this.addProfessionalExperience(exp));
    cv.langues.forEach((lang) => this.addLanguage(lang));
  
    console.log("✅ Backend a renvoyé ces compétences :", cv.competences); // 🔍 Debugging
  
    // 🟢 Vérifie que `competences` est bien défini
    if (cv.competences && cv.competences.length > 0) {
      this.form.patchValue({
        technicalSkills: cv.competences[0]  // ✅ Copier competences dans technicalSkills
      });
    } else {
      console.warn("⚠️ Aucune compétence reçue, initialisation d'une valeur par défaut...");
      this.form.patchValue({
        technicalSkills: {  // 🟢 Initialisation par défaut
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
      });
    }
  }
  

  // 🔹 Ajout des Formations Académiques
  get academicFormations(): FormArray {
    return this.form.get('academicFormations') as FormArray;
  }

  addAcademicFormation(data?: any): void {
    this.academicFormations.push(this.fb.group({
      university: [data?.university || '', Validators.required],
      diplome: [data?.diplome || '', Validators.required],
      dateDebut: [data?.dateDebut || '', Validators.required],
      dateFin: [data?.dateFin || '', Validators.required]
    }));
  }

  removeAcademicFormation(index: number): void {
    this.academicFormations.removeAt(index);
  }

  // 🔹 Ajout des Expériences Professionnelles
  get professionalExperiences(): FormArray {
    return this.form.get('professionalExperiences') as FormArray;
  }

  addProfessionalExperience(data?: any): void {
    this.professionalExperiences.push(this.fb.group({
      entreprise: [data?.entreprise || '', Validators.required],
      dateDebut: [data?.dateDebut || '', Validators.required],
      dateFin: [data?.dateFin || '', Validators.required],
      poste: [data?.poste || '', Validators.required],
      nomProjet: [data?.nomProjet || ''],
      client: [data?.client || ''],
      equipe: [data?.equipe || ''],
      description: [data?.description || ''],
      travailRealise: [data?.travailRealise || ''],
      environnement: [data?.environnement || '']
    }));
  }

  removeProfessionalExperience(index: number): void {
    this.professionalExperiences.removeAt(index);
  }

  // 🔹 Ajout des Langues
  get languages(): FormArray {
    return this.form.get('languages') as FormArray;
  }

  addLanguage(data?: any): void {
    this.languages.push(this.fb.group({
      name: [data?.name || '', Validators.required],
      niveau: [data?.niveau || '', Validators.required]
    }));
  }

  removeLanguage(index: number): void {
    this.languages.removeAt(index);
  }

  // 🔹 Soumission du formulaire
  onSubmit(): void {
    if (!this.userId) {
        alert("❌ Erreur : userId non trouvé !");
        return;
    }

    // 🔹 Vérification et extraction correcte des valeurs
    const technicalSkillsData = this.form.value.technicalSkills || {}; // ✅ Vérifier que technicalSkills existe et éviter les erreurs

    const cvData: Cv = {
        id_cv: this.idCv ?? undefined,
        userId: this.userId,
        competences: [technicalSkillsData], // ✅ Utilisation directe sans `.map()`
        educations: this.form.value.academicFormations || [],
        experiences: this.form.value.professionalExperiences || [],
        langues: this.form.value.languages || []
    };

    console.log("📤 Données envoyées au backend :", cvData);

    this.cvService.saveCv(this.userId, cvData).subscribe(
        (response: Cv) => {
            console.log('✅ CV enregistré avec succès:', response);
            alert('Votre CV a été enregistré avec succès !');
        },
        (error: any) => {
            console.error('❌ Erreur lors de la sauvegarde du CV:', error);
            alert("Erreur lors de l’enregistrement du CV.");
        }
    );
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

  downloadCV() {
    // Création du PDF
    const doc = new jsPDF();
    
    // Ajout du contenu du CV (adaptez à votre structure)
    doc.setFontSize(20);
    doc.text('CV Professionnel', 105, 20, { align: 'center' });
    
    doc.setFontSize(16);
    doc.text('H.B', 20, 40);
    doc.text('Développeur Java, JEE', 20, 50);
    doc.text('3+ ans d\'expérience', 20, 60);
    
    // Section Compétences
    doc.setFontSize(14);
    doc.text('COMPETENCES TECHNIQUES ET FONCTIONNELLES', 20, 80);
    doc.text('- Développement: Java, JEE, Spring Boot', 20, 90);
    // ... ajoutez les autres sections

    // Sauvegarde locale
    doc.save('mon_cv.pdf');
  }

  saveToLibrary() {
    // Implémentez la logique de sauvegarde ici
    console.log('CV sauvegardé dans la bibliothèque');
  }

  isGenerating=false;
  async generateCV() {
    if (this.isGenerating) return;
    this.isGenerating = true;
  
    try {
      const element = document.getElementById('cv-content');
      if (!element) {
        throw new Error('CV content element not found');
      }
  
      // Apply PDF-specific styles
      element.classList.add('pdf-export-mode');
      
      await this.pdfService.generateMultiPagePdf(element, 'my-cv');
    } catch (error) {
      console.error('Error generating PDF:', error);
      // Show error to user
    } finally {
      const element = document.getElementById('cv-content');
      if (element) element.classList.remove('pdf-export-mode');
      this.isGenerating = false;
    }
  }

}
