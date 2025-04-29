import { DocumentServiceService } from '../../services/document-service.service';
import { AuthService } from '../../services/auth.service';
import { Component, Inject, PLATFORM_ID, OnInit } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { ApiRoutingServiceUser } from '../../services/api-routing-user.service';
import { User } from '../../models/User.model';
import { FormBuilder, FormGroup, FormArray, Validators, FormControl } from '@angular/forms';


@Component({
  selector: 'app-carte-profil-candiat',
  templateUrl: './carte-profil-candiat.component.html',
  styleUrls: ['./carte-profil-candiat.component.scss']
})
export class CarteProfilCandiatComponent implements OnInit {

  profilePicture: string = '';
  profileTitre: string = 'Titre';
  profileName: string = 'Nom';
  profilePrenom: string= 'prenom';
  profileEmail: string = 'aaaa@aaaa.aaa';
  profilePhone: string = '+216 00000000';
  profileLinkedIn: string = 'Entrer lien de LinkedIn';
  profileLocation: string = 'Addresse';
  profileBirthDate: string = 'Année-moi-jour';
  profileDescription: string = 'Résumé professionnel';
  profileSexe: any;
  titreDeProfilControl = new FormControl('');
  

  // Editing states
  isEditingContact: boolean = false;
  isEditingLocation: boolean = false;
  isEditingPersonal: boolean = false;
  isSavedContact: boolean = false;
  isSavedLocation: boolean = false;
  isSavedPersonal: boolean = false;
  isEditingTitle: boolean = false;
  isSavedTitre: boolean = false;
  showAcademicPopup: boolean = false;

  // File upload
  selectedFile: File | null = null;
  isUploading: boolean = false;

  // User data
  userData!: User;

  constructor(
    @Inject(PLATFORM_ID) private platformId: Object,
    private apiServiceUser: ApiRoutingServiceUser,
    private authService: AuthService,
    private documentService: DocumentServiceService
  ) {}

  ngOnInit(): void {
    if (isPlatformBrowser(this.platformId)) {
      const storedImage = sessionStorage.getItem('ImageProfile');
      if (storedImage) {
        this.profilePicture = storedImage;
      }
    }

    this.loadUserData();
  }

  triggerFileInput(): void {
    const fileInput = document.getElementById('fileInput') as HTMLInputElement;
    fileInput?.click();
  }

  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      const file = input.files[0];
      if (file && (file.type === 'image/jpeg' || file.type === 'image/png' || file.type === 'image/jpg')) {
        this.selectedFile = file;

        const reader = new FileReader();
        reader.onload = (e: ProgressEvent<FileReader>) => {
          if (e.target?.result) {
            this.profilePicture = e.target.result as string;
          }
        };
        reader.readAsDataURL(file);
      } else {
        alert('Seules les images JPG, JPEG ou PNG sont autorisées.');
        this.selectedFile = null;
      }
    }
  }

  uploadProfilePicture(): void {
    if (!this.selectedFile) {
      alert('Veuillez sélectionner un fichier avant de sauvegarder.');
      return;
    }

    this.isUploading = true;
    const userId: number | null = this.authService.getUserId();
    const fileName = `profile_${userId}_${Date.now()}`;

    if (userId !== null) {
      this.documentService.getDocumentsByUserAndFolder(userId, "ProfileImage").subscribe({
        next: (response) => {
          if (response.length > 0) {
            this.documentService.deleteDocument(response[0].document).subscribe({
              next: () => console.log('Previous profile image deleted')
            });
          }
        }
      });
    }

    this.documentService.uploadDocument(this.selectedFile, fileName, "ProfileImage").subscribe({
      next: (response) => {
        console.log('Document uploaded successfully:', response.presignedUrl);
        sessionStorage.setItem("ImageProfile", response.presignedUrl);
        this.selectedFile = null;
        this.isUploading = false;
        this.authService.notifyProfileUpdate();
      },
      error: (error) => {
        console.error('Error during document upload:', error);
        this.isUploading = false;
      }
    });
  }

  loadUserData(): void {
    const token = this.authService.getToken();
    const email = this.authService.getEmailFromToken();

    if (email && token) {
      this.apiServiceUser.getUserByEmail(email, token).subscribe({
        next: (user: User) => {
          this.userData = user;
          this.updateProfile();
        },
        error: (err) => {
          console.error('Failed to fetch user data:', err);
        }
      });
    }
  }

  updateProfile(): void {
    if (this.userData) {
      this.profileTitre = this.userData.nomSociete || 'Titre';
      this.profileName = this.userData.lastName;
      this.profilePrenom= this.userData.firstName ;
      this.profileEmail = this.userData.email || 'aaaa@aaaa.aaa';
      this.profilePhone = this.userData.phone || '+216 00000000';
      this.profileLinkedIn = this.userData.linkedinUrl || 'Entrer lien de LinkedIn';
      this.profileLocation = this.userData.address || 'Addresse';
      this.profileBirthDate = this.userData.dateOfBirth ? this.formatDate(this.userData.dateOfBirth) : '...';
      this.profileDescription = this.userData.sexe || 'Résumé professionnel';
    }
  }

  private formatDate(date: Date | string): string {
    if (typeof date === 'string') {
      return date;
    }
    return date.toISOString().split('T')[0];
  }

  updateUserData(): void {
    const token = this.authService.getToken();
    if (!token) {
      console.error('No token available');
      return;
    }

    const updatedData = {
      firstName: this.userData.firstName,
      lastName: this.userData.lastName,
      phone: this.userData.phone,
      linkedinUrl: this.userData.linkedinUrl,
      address: this.userData.address,
      dateOfBirth: this.userData.dateOfBirth instanceof Date ?
        this.userData.dateOfBirth.toISOString() :
        this.userData.dateOfBirth,
      sexe: this.userData.sexe,
      nomSociete: this.userData.nomSociete
    };

    this.apiServiceUser.updateUserByEmail(this.userData.email, updatedData, token).subscribe({
      next: (response) => {
        console.log('User updated successfully:', response);
        const storedProfile = sessionStorage.getItem('profile');
const existingProfile = storedProfile ? JSON.parse(storedProfile) : {};

existingProfile.firstName = updatedData.firstName;
existingProfile.lastName = updatedData.lastName;

sessionStorage.setItem('profile', JSON.stringify(existingProfile));

        
        this.authService.notifyProfileUpdate();
        this.loadUserData();
      },
      error: (error) => {
        console.error('Error updating user:', error);
      }
    });
  }

  editBlock(block: string): void {
    if (block === 'contact') {
      this.isEditingContact = !this.isEditingContact;
      this.isSavedContact = false;
    } else if (block === 'location') {
      this.isEditingLocation = !this.isEditingLocation;
      this.isSavedLocation = false;
    } else if (block === 'personal') {
      this.isEditingPersonal = !this.isEditingPersonal;
      this.isSavedPersonal = false;
    }
  }

  editInfo(field: string): void {
    let newValue = prompt(`Veuillez entrer la nouvelle valeur pour ${field}`);
    if (newValue !== null) {
      if (field === 'Titre') {
        this.userData.nomSociete = newValue;
        this.profileTitre = newValue;
      } else if (field === 'name') {
        this.profileName = this.userData.lastName;
        this.profilePrenom = this.userData.firstName;
      } else if (field === 'birthdate') {
        // Handle date conversion
        this.userData.dateOfBirth = new Date(newValue);
        this.profileBirthDate = newValue;
      } else if (field === 'description') {
        this.userData.sexe = newValue;
        this.profileDescription = newValue;
      } else if (field === 'phone') {
        this.userData.phone = newValue;
        this.profilePhone = newValue;
      } else if (field === 'linkedin') {
        this.userData.linkedinUrl = newValue;
        this.profileLinkedIn = newValue;
      } else if (field === 'address') {
        this.userData.address = newValue;
        this.profileLocation = newValue;
      }
      
      // Call the update API after modification
      this.updateUserData();
    }
  }

  saveBlock(block: string): void {
    if (!this.userData) return;
  
    if (block === 'Titre') {
      this.isSavedTitre = true;
      this.isEditingTitle = false;
      this.userData.nomSociete = this.profileTitre;
    } else if (block === 'contact') {
      this.isSavedContact = true;
      this.isEditingContact = false;
      this.userData.email = this.profileEmail;  // 🔵 très important !
      this.userData.phone = this.profilePhone;
      this.userData.linkedinUrl = this.profileLinkedIn;
    } else if (block === 'location') {
      this.isSavedLocation = true;
      this.isEditingLocation = false;
      this.userData.address = this.profileLocation;
    } else if (block === 'personal') {
      this.isSavedPersonal = true;
      this.isEditingPersonal = false;
  
      this.userData.firstName = this.profilePrenom;
      this.userData.lastName = this.profileName;
      this.userData.dateOfBirth = this.profileBirthDate as any;
      this.userData.sexe = this.profileDescription;
      this.userData.email = this.profileEmail; // 🔵 ici aussi !
    }
  
    // ✅ Important : appel après avoir bien mis à jour tous les champs
    this.updateUserData();
  }
  
  
}
