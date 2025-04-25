import { Component, OnInit } from '@angular/core';
import { AuthService } from '../../services/auth.service';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { DocumentServiceService } from '../../services/document-service.service';

@Component({
  selector: 'app-carte-type-sejour',
  templateUrl: './carte-type-sejour.component.html',
  styleUrl: './carte-type-sejour.component.scss'
})
export class CarteTypeSejourComponent implements OnInit {
  showPdf = false;
  sanitizedPdfSrc!: SafeResourceUrl;
  userId: number | null = null;
  documents: any[] = [];
  selectedDocument: any = null;

  constructor(
    private authService: AuthService,
    private sanitizer: DomSanitizer,
    private documentService: DocumentServiceService
  ) {}

  ngOnInit(): void {
    this.userId = this.authService.getUserId();
    if (this.userId) {
      this.loadDocuments();
    } else {
      console.error('User is not authenticated');
    }
  }

  loadDocuments(): void {
    if (this.userId) {
    this.documentService.getDocumentsByUserAndFolder(this.userId!, "Type_Sejour").subscribe(
      response => {
        this.documents=response;
        console.log(this.documents);
      },
      error => {
        console.error('Erreur lors du chargement des Types de sejour', error);
      }
    );
    }
  }

  viewDocument(documentData: any): void {
    this.selectedDocument = documentData;
    if (documentData.presignedUrl) {
      // Sanitize the URL and open it
      this.sanitizedPdfSrc = this.sanitizer.bypassSecurityTrustResourceUrl(documentData.presignedUrl);
      this.showPdf = true;
    } else {
      console.error('No presigned URL available for this document');
    }
  }

  closePdf(): void {
    this.showPdf = false;
    this.selectedDocument = null;
  }


  confirmDelete(documentId: number, fileName: string): void {
    const confirmResult = confirm(`Êtes-vous sûr de vouloir supprimer ${fileName}?`);
    
    if (confirmResult) {
      this.deleteDocument(documentId);
      alert('Document supprimé avec succès');
    }
    // No else block needed — nothing happens if user cancels
  }
  
isDeleting = false;

deleteDocument(documentId: number): void {
    this.isDeleting = true;
    this.documentService.deleteDocument(documentId).subscribe({
        next: () => {
            this.documents = this.documents.filter(
                doc => doc.document.idDocument !== documentId
            );
            this.isDeleting = false;
        },
        error: () => {
            this.isDeleting = false;
        }
    });
}
}
