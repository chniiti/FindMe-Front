import { Component } from '@angular/core';
import { FileService } from '../../services/file.service';
import { UserProfileDTO } from '../../_model/UserProfileDTO';
import { AuthService } from '../../services/auth.service';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';

@Component({
  selector: 'app-list-document',
  templateUrl: './list-document.component.html',
  styleUrls: ['./list-document.component.scss']
})
export class ListDocumentComponent {
  userProfile!: UserProfileDTO; // Stocke le profil utilisateur
  email: string = '';
  showPdf = false; // Flag pour afficher/masquer l'iframe
  pdfSrc = ''; // Source du PDF brut
  sanitizedPdfSrc!: SafeResourceUrl; // Source sécurisée pour l'iframe

  constructor(
    private fileService: FileService,
    private authService: AuthService,
    private sanitizer: DomSanitizer
  ) {}

  ngOnInit(): void {
    this.email = this.authService.getEmailFromToken(); // Récupère l'email du user connecté
    if (this.email) {
      this.getUserProfile();
    } else {
      console.error('Utilisateur non connecté');
    }
  }

  getUserProfile(): void {
    this.fileService.getUserProfile(this.email).subscribe({
      next: (data) => {
        this.userProfile = data;
      },
      error: (err) => {
        console.error('Erreur lors de la récupération du profil :', err);
      }
    });
  }

  openPdf(base64Document: string, event: Event): void {
    event.preventDefault(); // Empêche le téléchargement automatique
    this.pdfSrc = 'data:application/pdf;base64,' + base64Document;
    this.sanitizedPdfSrc = this.sanitizer.bypassSecurityTrustResourceUrl(this.pdfSrc);
    this.showPdf = true;
  }

  closePdf(): void {
    this.showPdf = false;
  }
}
