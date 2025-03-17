import { Component } from '@angular/core';
import { Router } from '@angular/router';
@Component({
  selector: 'app-creez-cv',
  templateUrl: './creez-cv.component.html',
  styleUrl: './creez-cv.component.scss'
})
export class CreezCvComponent {
  constructor(private router: Router) {}
  CreateCvManuellement() {
    this.router.navigate(['/cv-manuelle']);
  }
  CreateCvApartiePDF(){
    this.router.navigate(['/upload-cv']);
  }
}
