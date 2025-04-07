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

    const sampleBase64 = 'JVBERi0xLjQKJeLjz9MKMyAwIG9iago8PC9UeXBlIC9QYWdl...'; // Short test base64
    this.pdfSrc = 'data:application/pdf;base64,' + sampleBase64;
    this.sanitizedPdfSrc = this.sanitizer.bypassSecurityTrustResourceUrl(this.pdfSrc);
    this.showPdf = true;

  }

  // Method to open PDF in an iframe
openPdf(base64Document: string, event: Event): void {
  event.preventDefault();

  if (!base64Document) {
    console.error('Base64 content is empty');
    return;
  }

  console.log('Base64 content (start):', base64Document.substring(0, 30)); // Log beginning of string

  this.pdfSrc = 'data:application/pdf;base64,' + base64Document;
  this.sanitizedPdfSrc = this.sanitizer.bypassSecurityTrustResourceUrl(this.pdfSrc);
  this.showPdf = true;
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

  onDeleteFile(fileUrl: string) {
    this.documentService.deleteFile(fileUrl).subscribe({
      next: response => {
        console.log('Success:', response);
        // Optionally refresh the view or remove item from list
      },
      error: error => {
        console.error('Error deleting file:', error);
      }
    });
  }

  confirmDelete(fileUrl: string): void {
    const confirmResult = confirm('Are you sure you want to delete this document?');
    if (confirmResult) {
      this.onDeleteFile(fileUrl);
    }
  }
}
