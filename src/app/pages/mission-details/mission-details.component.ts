import { Component } from '@angular/core';

@Component({
  selector: 'app-mission-details',
  templateUrl: './mission-details.component.html',
  styleUrl: './mission-details.component.scss'
})
export class MissionDetailsComponent {
  showPostulerCard: boolean = false;
  uploadedFile: File | null = null;
  isDragging = false;

  // Handle file selection from input
  onFileSelected(event: any) {
    const file = event.target.files[0];
    this.validateAndSetFile(file);
  }

  // Handle drag over event
  onDragOver(event: DragEvent) {
    event.preventDefault();
    this.isDragging = true;
  }

  // Handle drag leave event
  onDragLeave(event: DragEvent) {
    this.isDragging = false;
  }

  // Handle drop event
  onDrop(event: DragEvent) {
    event.preventDefault();
    this.isDragging = false;
    
    if (event.dataTransfer?.files.length) {
      const file = event.dataTransfer.files[0];
      this.validateAndSetFile(file);
    }
  }

  // Validate and set file
  validateAndSetFile(file: File) {
    if (!file) return;

    if (file.type !== 'application/pdf') {
      alert('Seuls les fichiers PDF sont acceptés.');
      return;
    }

    if (file.size > 20 * 1024 * 1024) { // 20MB max
      alert('La taille du fichier dépasse la limite de 20 Mo.');
      return;
    }

    this.uploadedFile = file;
  }
  AciverCard(){
    this.showPostulerCard = true;
  }
  DesactiverCard(){
    this.showPostulerCard = false;
    console.log(this.showPostulerCard)
  }
}
