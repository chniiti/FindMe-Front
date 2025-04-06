import { Component, OnInit } from '@angular/core';
import { AuthService } from '../../services/auth.service';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { DocumentServiceService } from '../../services/document-service.service';

@Component({
  selector: 'app-list-document',
  templateUrl: './list-document.component.html',
  styleUrls: ['./list-document.component.scss']
})
export class ListDocumentComponent implements OnInit {
  showPdf = false; // Flag to show/hide iframe
  pdfSrc = ''; // Raw PDF source
  sanitizedPdfSrc!: SafeResourceUrl; // Secure source for iframe
  userId: number | null = null; 
  documents: any[] = []; // Array to hold documents

  constructor(
    private authService: AuthService,
    private sanitizer: DomSanitizer,
    private documentService: DocumentServiceService
  ) {}

  ngOnInit(): void {
    this.userId = this.authService.getUserId();  // Get userId dynamically from the token
    if (this.userId) {
      this.loadDocuments(); // Load documents for the user
    } else {
      console.error('User is not authenticated');
    }
  }

  // Method to open PDF in an iframe
  openPdf(base64Document: string, event: Event): void {
    event.preventDefault(); // Prevent automatic download
    this.pdfSrc = 'data:application/pdf;base64,' + base64Document;
    this.sanitizedPdfSrc = this.sanitizer.bypassSecurityTrustResourceUrl(this.pdfSrc);
    this.showPdf = true; // Show the PDF iframe
  }

  // Close the PDF iframe
  closePdf(): void {
    this.showPdf = false;
  }

  // Method to load documents from the backend
  loadDocuments(): void {
    if (this.userId) {
      this.documentService.getDocumentsByUser(this.userId).subscribe(
        (response) => {
          this.documents = response; // Store documents in the array
          console.log('Documents loaded:', this.documents);
        },
        (error) => {
          console.error('Error loading documents:', error);
        }
      );
    }
  }
}
