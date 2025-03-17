import { Component } from '@angular/core';

@Component({
  selector: 'app-profil',
  templateUrl: './profil.component.html',
  styleUrls: ['./profil.component.scss']
})
export class ProfilComponent {
  profilePhoto: string = 'assets/images/default-profile.png';
  profileTitre: string = 'Titre';
  profileName: string = 'Nom et prénom';
  profileEmail: string = 'aaaa@aaaa.aaa';
  profilePhone: string = '+216 00000000';
  profileLinkedIn: string = 'Entrer lien de LinkedIn';
  profileLocation: string = 'Addresse';
  profileBirthDate: string = '...';
  profileDescription: string = 'Description de mon profil';  // Description ajoutée

  // États d'édition
  isEditingContact: boolean = false;
  isEditingLocation: boolean = false;
  isEditingPersonal: boolean = false;
  isSavedContact: boolean = false;
  isSavedLocation: boolean = false;
  isSavedPersonal: boolean = false;
  isEditingTitle: boolean = false;
  isSavedTitre: boolean = false; // Added for handling Title save state

  // Fonction pour activer l'édition du bloc "Coordonnées"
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

  // Fonction pour activer l'édition d'un champ individuel
  editInfo(field: string): void {
    let newValue = prompt(`Veuillez entrer la nouvelle valeur pour ${field}`);
    if (newValue !== null) {
      if (field === 'Titre') {
        this.profileTitre = newValue;
      } else if (field === 'name') {
        this.profileName = newValue;
      } else if (field === 'birthdate') {
        this.profileBirthDate = newValue;
      } else if (field === 'description') {
        this.profileDescription = newValue;
      }
    }
  }

  // Fonction pour sauvegarder les modifications de chaque bloc
  saveBlock(block: string): void {
    if (block === 'Titre') {
      this.isSavedTitre = true;
      this.isEditingTitle = false;
    } else if (block === 'contact') {
      this.isSavedContact = true;
      this.isEditingContact = false;
    } else if (block === 'location') {
      this.isSavedLocation = true;
      this.isEditingLocation = false;
    } else if (block === 'personal') {
      this.isSavedPersonal = true;
      this.isEditingPersonal = false;
    }
  }

  // Fonction pour gérer l'upload de l'image
  onFileSelected(event: any) {
    const file = event.target.files[0];
    if (file && (file.type === 'image/jpeg' || file.type === 'image/png' || file.type === 'image/jpg')) {
      const reader = new FileReader();
      reader.onload = (e: any) => {
        this.profilePhoto = e.target.result;
      };
      reader.readAsDataURL(file);
    } else {
      alert('Seules les images JPG, JPEG ou PNG sont autorisées.');
    }
  }

  // Fonction pour déclencher l'upload de l'image
  triggerFileInput() {
    const fileInput = document.getElementById('fileInput') as HTMLInputElement;
    fileInput?.click();
  }
}
