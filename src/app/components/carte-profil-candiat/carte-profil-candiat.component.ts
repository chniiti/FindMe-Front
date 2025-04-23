import { Component, OnInit } from '@angular/core';
import { AuthService } from '../../services/auth.service';
import { ApiRoutingServiceUser } from '../../services/api-routing-user.service';
import { HttpParams } from '@angular/common/http';
import { finalize } from 'rxjs/operators';

interface UserProfile {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  linkedinUrl: string;
  address: string;
  dateOfBirth: string;
  sexe?: string;
  profilePicture?: string;
}

@Component({
  selector: 'app-carte-profil-candiat',
  templateUrl: './carte-profil-candiat.component.html',
  styleUrls: ['./carte-profil-candiat.component.scss']
})
export class CarteProfilCandiatComponent implements OnInit {
  profilePicture: string = 'assets/images/default-avatar.png';
  profileTitre: string = 'Titre';
  profileName: string = 'Nom et prénom';
  profileEmail: string = '';
  profilePhone: string = '';
  profileLinkedIn: string = '';
  profileLocation: string = '';
  profileBirthDate: string = '';
  profileDescription: string = '';
  profileGender: string = '';

  isLoading: boolean = true;
  isEditingPersonal: boolean = false;
  isEditingContact: boolean = false;
  isEditingLocation: boolean = false;
  hasError: boolean = false;
  errorMessage: string = '';

  tempProfileData: Partial<UserProfile> = {};

  constructor(
    private authService: AuthService,
    private apiUserService: ApiRoutingServiceUser
  ) {}

  ngOnInit(): void {
    this.loadUserProfile();
  }

  loadUserProfile(): void {
    this.isLoading = true;
    this.hasError = false;

    const email = this.authService.getEmailFromToken();

    if (!email) {
      this.handleError('Email not found in token');
      return;
    }

    const params = new HttpParams().set('email', email);

    this.apiUserService.requestGetApi('/by-email', params)
      .pipe(finalize(() => this.isLoading = false))
      .subscribe({
        next: (response: UserProfile) => this.handleProfileResponse(response),
        error: (err) => this.handleError('Failed to load profile', err)
      });
  }

  private handleProfileResponse(response: UserProfile): void {
    this.profileName = this.formatFullName(response.firstName, response.lastName);
    this.profileEmail = response.email || '';
    this.profilePhone = response.phone || '';
    this.profileLinkedIn = response.linkedinUrl || '';
    this.profileLocation = response.address || '';
    this.profileBirthDate = this.formatDate(response.dateOfBirth) || '';
    this.profileGender = response.sexe || '';
    this.profilePicture = response.profilePicture || this.profilePicture;
    this.profileDescription = 'Professional summary'; // Optional

    this.tempProfileData = { ...response };
  }

  private handleError(message: string, error?: any): void {
    console.error(message, error);
    this.hasError = true;
    this.errorMessage = message;
    this.isLoading = false;
  }

  private formatDate(dateString: string): string {
    if (!dateString) return '';
    const date = new Date(dateString);
    return date.toLocaleDateString('fr-FR');
  }

  private formatFullName(firstName?: string, lastName?: string): string {
    return [firstName, lastName].filter(Boolean).join(' ') || 'Nom et prénom';
  }

  editBlock(section: string): void {
    this.isEditingPersonal = false;
    this.isEditingContact = false;
    this.isEditingLocation = false;

    switch (section) {
      case 'personal':
        this.isEditingPersonal = true;
        break;
      case 'contact':
        this.isEditingContact = true;
        break;
      case 'location':
        this.isEditingLocation = true;
        break;
    }
  }

  saveBlock(section: string): void {
    console.log(`Saving changes for ${section} section`);
    this.editBlock('cancel');
  }

  cancelEdit(): void {
    this.isEditingPersonal = false;
    this.isEditingContact = false;
    this.isEditingLocation = false;

    if (this.tempProfileData) {
      this.handleProfileResponse(this.tempProfileData as UserProfile);
    }
  }

  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files[0]) {
      const file = input.files[0];

      if (!file.type.match('image.*')) {
        this.handleError('Please select an image file');
        return;
      }

      const reader = new FileReader();
      reader.onload = (e: any) => {
        this.profilePicture = e.target.result;
      };
      reader.readAsDataURL(file);
    }
  }

  triggerFileInput(): void {
    const fileInput = document.getElementById('fileInput') as HTMLInputElement;
    fileInput?.click();
  }
}
