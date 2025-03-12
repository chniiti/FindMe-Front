import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, FormArray, Validators, FormControl  } from '@angular/forms';

@Component({
  selector: 'app-information-cv',
  templateUrl: './information-cv.component.html',
  styleUrl: './information-cv.component.scss'
})
export class InformationCvComponent {
  form: FormGroup;

  constructor(private fb: FormBuilder) {
    this.form = this.fb.group({
      academicFormations: this.fb.array([]),
      technicalSkills: this.fb.group({
        markupLanguages: [''],
        programmingLanguages: [''],
        frameworks: [''],
        operatingSystems: [''],
        databases: [''],
        apis: [''],
        design: [''],
        methodology: [''],
        tools: ['']
      }),
      professionalExperiences: this.fb.array([]),
      languages: this.fb.array([])
    });
  }

  ngOnInit(): void {
    this.addAcademicFormation();
    this.addProfessionalExperience();
    this.addLanguage();
  }

  academicFormations(): FormArray {
    return this.form.get("academicFormations") as FormArray
  }

  newAcademicFormation(): FormGroup {
    return this.fb.group({
      startDate: ['', Validators.required],
      endDate: ['', Validators.required],
      university: ['', Validators.required],
      diploma: ['', Validators.required],
    })
  }

  addAcademicFormation() {
    this.academicFormations().push(this.newAcademicFormation());
  }

  removeAcademicFormation(i: number) {
    this.academicFormations().removeAt(i);
  }

  professionalExperiences(): FormArray {
    return this.form.get("professionalExperiences") as FormArray
  }

  newProfessionalExperience(): FormGroup {
    return this.fb.group({
      startDate: ['', Validators.required],
      endDate: ['', Validators.required],
      jobTitle: ['', Validators.required],
      projectName: [''],
      company: ['', Validators.required],
      description: ['']
    })
  }

  addProfessionalExperience() {
    this.professionalExperiences().push(this.newProfessionalExperience());
  }

  removeProfessionalExperience(i: number) {
    this.professionalExperiences().removeAt(i);
  }

  languages(): FormArray {
    return this.form.get("languages") as FormArray
  }

  newLanguage(): FormGroup {
    return this.fb.group({
      language: ['', Validators.required],
      level: ['', Validators.required]
    })
  }

  addLanguage() {
    this.languages().push(this.newLanguage());
  }

  removeLanguage(i: number) {
    this.languages().removeAt(i);
  }

  onSubmit() {
    console.log(this.form.value); // Process the form data
  }
}