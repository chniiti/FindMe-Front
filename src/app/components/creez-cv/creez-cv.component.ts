import { Component, EventEmitter, Output } from '@angular/core';

@Component({
  selector: 'app-creez-cv',
  templateUrl: './creez-cv.component.html',
  styleUrls: ['./creez-cv.component.scss'] // fix typo "styleUrl" ➜ "styleUrls"
})
export class CreezCvComponent {
  @Output() activeSectionChange = new EventEmitter<string>();

  CreateCvManuellement() {
    this.activeSectionChange.emit('cvmanuelle');
  }

  CreateCvApartiePDF() {
    this.activeSectionChange.emit('uploadcvpdf');
  }
}
