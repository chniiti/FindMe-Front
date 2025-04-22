import { Component, OnInit } from '@angular/core';
import { AuthService } from '../../services/auth.service';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { DocumentServiceService } from '../../services/document-service.service';

@Component({
  selector: 'app-interface-certif',
  standalone: true,
  imports: [],
  templateUrl: './interface-certif.component.html',
  styleUrl: './interface-certif.component.scss'
})
export class InterfaceCertifComponent implements OnInit {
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
      this.documentService.getDocumentsByUser(this.userId).subscribe(
        (response: any[]) => {
          this.documents = response;
          console.log('Documents loaded:', this.documents);
        },
        (error) => {
          console.error('Error loading documents:', error);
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