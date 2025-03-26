// upload-cv.component.ts
import { Component, ElementRef, ViewChild } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Cv } from '../../_model/Cv';
import { FormBuilder, FormGroup } from '@angular/forms';
import { CvService } from '../../services/cv.service';

@Component({
  selector: 'app-upload-cv',
  templateUrl: './upload-cv.component.html',
  styleUrls: ['./upload-cv.component.scss']
})
export class UploadCvComponent {
  @ViewChild('fileInput') fileInput!: ElementRef;
  selectedFile: File | null = null;
  isLoading = false;
  errorMessage = '';
  parsedData: any = null;
  userId: number | null = null;
  idCv: number | null = null;

  constructor(private http: HttpClient,private cvService: CvService) {}
  ngOnInit(): void {
    const storedUserId = localStorage.getItem("userId");
    const storedcvId = localStorage.getItem("id_cv");
    if (!storedUserId || !storedcvId) {
      console.error("❌ UserId ou CvId non trouvé dans localStorage !");
      return;
    }
    this.userId = Number(storedUserId);
    this.idCv = Number(storedcvId); // 🔹 Convertir en number
    console.log("✅ UserId récupéré :", this.userId);
  } 
  onFileSelected(event: any) {
    const file: File = event.target.files[0];
    if (file) {
      this.selectedFile = file;
    }
  }
  triggerFileInput() {
    this.fileInput.nativeElement.click();
  }
  saveModal() {
    if (!this.selectedFile) return;

    this.isLoading = true;
    this.errorMessage = '';
    
    const formData = new FormData();
    formData.append('file', this.selectedFile);

    this.http.post<any>('http://localhost:8000/parse-cv/', formData).subscribe({
      next: (response) => {
        this.parsedData = this.transformResponse(response);
        this.isLoading = false;
        console.log(response)
        this.onSave(response);
      },
      error: (err) => {
        this.errorMessage = 'Erreur lors de l\'analyse du CV';
        this.isLoading = false;
      }
    });    
  }
onSave(parsedData:any): void {
    if (!this.userId) {
        alert("❌ Erreur : userId non trouvé !");
        return;
    }
    
    const cvData: Cv = {
        id_cv: this.idCv ?? undefined,
        userId: this.userId,
        competences: [this.transformResponse(parsedData).competencesTechniques], // ✅ Utilisation directe sans `.map()`
        educations:  [],
        experiences:  [],
        langues:  []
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
  private transformResponse(data: any): any {
    return {
      education: data.education?.map((edu: any) => ({
        diplome: edu.degree,
        etablissement: edu.institution,
        anneeDebut: edu.start_year,
        anneeFin: edu.end_year
      })) || [],
      
      competencesTechniques: {
        langagesProgrammation: data.technical_skills?.programming_languages.join(', ') || '',
        frameworks: data.technical_skills?.frameworks.join(', ') || '',
        basesDeDonnees: data.technical_skills?.databases.join(', ') || '',
        systemesExploitation: data.technical_skills?.operating_systems.join(', ') || '',
        outils: data.technical_skills?.tools.join(', ') || ''
      },
      
      langues: data.languages?.map((lang: any) => ({
        langue: lang.language,
        niveau: lang.proficiency
      })) || [],
      
      projets: data.projects?.map((proj: any) => ({
        titre: proj.title,
        client: proj.client_name,
        compositionEquipe: proj.team_composition,
        anneeDebut: proj.start_year,
        anneeFin: proj.end_year
      })) || []
    };
  }
}
