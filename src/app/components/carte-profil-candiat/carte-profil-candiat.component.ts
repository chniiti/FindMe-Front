import { DocumentServiceService } from '../../services/document-service.service';
import { AuthService } from '../../services/auth.service';
import { response } from 'express';
import { Component, Inject, PLATFORM_ID, OnInit } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
@Component({
  selector: 'app-carte-profil-candiat',
  templateUrl: './carte-profil-candiat.component.html',
  styleUrl: './carte-profil-candiat.component.scss'
})
export class CarteProfilCandiatComponent {

  profilePicture: string = '';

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

  // New properties for file upload
  selectedFile: File | null = null;
  isUploading: boolean = false;

  constructor(@Inject(PLATFORM_ID) private platformId: Object,
    private documentService: DocumentServiceService,
    private authService: AuthService
  ) {}

  // Existing functions...
  ngOnInit(): void {
    if (isPlatformBrowser(this.platformId)) {
      const storedImage = sessionStorage.getItem('ImageProfile');
      if (storedImage) {
        this.profilePicture = storedImage;
      }
    }
  }
  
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
  // aziz
  // File input trigger
  triggerFileInput(): void {
    const fileInput = document.getElementById('fileInput') as HTMLInputElement;
    fileInput?.click();
  }

  // Handle file selection and preview
  onFileSelected(event: any): void {
    const file = event.target.files[0];
    if (file && (file.type === 'image/jpeg' || file.type === 'image/png' || file.type === 'image/jpg')) {
      this.selectedFile = file;

      const reader = new FileReader();
      reader.onload = (e: any) => {
        this.profilePicture = e.target.result;
      };
      reader.readAsDataURL(file);
    } else {
      alert('Seules les images JPG, JPEG ou PNG sont autorisées.');
      this.selectedFile = null;
    }
  }

  // Upload the selected file to backend
  uploadProfilePicture(): void {
    if (!this.selectedFile) {
      alert('Veuillez sélectionner un fichier avant de sauvegarder.');
      return;
    }

    this.isUploading = true;

    // Generate a unique file name, e.g., using userId + timestamp
    const userId: number | null = this.authService.getUserId();
    this.documentService
    const fileName = `profile_${userId}_${Date.now()}`;
    if (userId !== null) {   
    this.documentService.getDocumentsByUserAndFolder(userId, "ProfileImage").subscribe({
      next: (response) => {
        console.log('Document:', response);
        this.documentService.deleteDocument(response[0].document).subscribe({
          next: (response) => {
            console.log(response)
          }})
      },
      error: (error) => {
        // console.error('Error during document upload:', error);
        // this.isUploading = false;
        // alert('Erreur lors de la sauvegarde de l\'image de profil.');
      }
    });}
    

    this.documentService.uploadDocument(this.selectedFile, fileName, "ProfileImage").subscribe({
      next: (response) => {
        console.log('Document uploaded successfully:', response.presignedUrl);
        sessionStorage.setItem("ImageProfile",response.presignedUrl)

        this.selectedFile = null;
        this.isUploading = false;
        // window.location.reload();
        this.authService.notifyProfileUpdate();

      },
      error: (error) => {
        console.error('Error during document upload:', error);
        this.isUploading = false;
        // alert('Erreur lors de la sauvegarde de l\'image de profil.');
      }
    });
  }

}