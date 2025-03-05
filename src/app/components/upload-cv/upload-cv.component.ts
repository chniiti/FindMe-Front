import { Component, ElementRef, ViewChild } from '@angular/core';


@Component({
  selector: 'app-upload-cv',
  templateUrl: './upload-cv.component.html',
  styleUrl: './upload-cv.component.scss'
})
export class UploadCvComponent {
  @ViewChild('fileInput') fileInput: ElementRef | undefined;
  selectedFileName: string | null = null;
  isOpen: boolean = true; // Ajout d'une variable pour contrôler l'affichage

  onFileSelected(event: any) {
    const file: File = event.target.files[0];
    if (file) {
      this.selectedFileName = file.name;
    } else {
      this.selectedFileName = null;
    }
  }

  triggerFileInput() {
    if (this.fileInput) {
      this.fileInput.nativeElement.click();
    }
  }

  closeModal() {
    this.isOpen = false; // Fermer la modale
  }

  saveModal() {
    // Ici, tu peux ajouter la logique pour sauvegarder
    this.closeModal();
  }
}
