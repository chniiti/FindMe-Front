import { Component } from '@angular/core';
import { FormBuilder, FormGroup, FormArray, Validators } from '@angular/forms';
import { Router } from '@angular/router'; // Importer le service Router


interface Experience {
  startDate: string;
  endDate: string;
  jobTitle: string;
  projectName: string;
  company: string;
  client: string;
  team: string;
  workDone: string;
  environment: string;
  description: string;
}

@Component({
  selector: 'app-cometence-professionnel-popup',
  templateUrl: './cometence-professionnel-popup.component.html',
  styleUrls: ['./cometence-professionnel-popup.component.scss']
})
export class CometenceProfessionnelPopupComponent {

  isOpen = true;
  experienceForm: FormGroup;
  experiences: FormArray;

  constructor(private fb: FormBuilder, private router: Router) {
    this.experienceForm = this.fb.group({
      experiences: this.fb.array([this.createExperience()])
    });
    this.experiences = this.experienceForm.get('experiences') as FormArray;
  }

  createExperience(): FormGroup {
    return this.fb.group({
      startDate: ['', Validators.required],
      endDate: ['', Validators.required],
      jobTitle: ['', Validators.required],
      projectName: [''],
      company: ['', Validators.required],
      client: [''],
      team: [''],
      workDone: [''],
      environment: [''],
      description: ['']
    });
  }

  getExperienceFormArray(): FormArray {
    return this.experienceForm.get('experiences') as FormArray;
  }

  addExperience(): void {
    this.getExperienceFormArray().push(this.createExperience());
  }

  removeExperience(index: number): void {
    this.getExperienceFormArray().removeAt(index);
  }

  onSubmit(): void {
    if (this.experienceForm.valid) {
      console.log(this.experienceForm.value);
    } else {
      console.error('Le formulaire est invalide');
    }
  }

  closePopup(): void {
    this.isOpen = false;
  }

  cancelPopup(): void {
    this.router.navigate(['/profil-page']);  }
}