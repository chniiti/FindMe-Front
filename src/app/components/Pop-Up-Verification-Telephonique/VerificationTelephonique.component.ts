import { Component, EventEmitter, Output } from '@angular/core';

@Component({
  selector: 'app-VerificationTelephonique',
  templateUrl: './VerificationTelephonique.component.html',
  styleUrl: './VerificationTelephonique.component.scss'
})
export class VerificationTelephoniqueComponent {
  showSuccessPopup = false;
  @Output() close = new EventEmitter<void>();
  @Output() success = new EventEmitter<void>(); // Add this
  moveToNext(event: Event, nextInput: HTMLInputElement | null) {
    const input = event.target as HTMLInputElement;
    if (input.value.length === 1 && nextInput) {
      nextInput.focus();
    }
  }
  onClose() {
    this.close.emit();
  }
  openSuccessPopup() {
    
    this.showSuccessPopup = true;
    // this.onClose()
  }

}
