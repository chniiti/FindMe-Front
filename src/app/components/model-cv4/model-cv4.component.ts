import { Component, OnInit } from '@angular/core';

interface CvTemplate {
  id: number;
  name: string;
  description: string;
  thumbnail: string;
  selected: boolean;
}

@Component({
  selector: 'app-model-cv4',
  templateUrl: './model-cv4.component.html',
  styleUrls: ['./model-cv4.component.scss']
})
export class ModelCv4Component implements OnInit {
  templates: CvTemplate[] = [
    {
      id: 1,
      name: 'Professional',
      description: 'Clean and formal design for corporate environments',
      thumbnail: 'professional-template',
      selected: false
    },
    {
      id: 2,
      name: 'Modern',
      description: 'Contemporary design with creative elements',
      thumbnail: 'modern-template',
      selected: false
    },
    {
      id: 3,
      name: 'Creative',
      description: 'Colorful and unique for creative professions',
      thumbnail: 'creative-template',
      selected: false
    },
    {
      id: 4,
      name: 'Minimalist',
      description: 'Simple and elegant with focus on content',
      thumbnail: 'minimalist-template',
      selected: false
    }
  ];

  selectedTemplate: CvTemplate | null = null;
  showTemplateForm: boolean = false;
  formData: any = {
    personalInfo: {},
    professionalSummary: '',
    workExperience: [],
    education: [],
    skills: []
  };

  constructor() { }

  ngOnInit(): void {
  }

  selectTemplate(template: CvTemplate): void {
    this.templates.forEach(t => t.selected = false);
    template.selected = true;
    this.selectedTemplate = template;
  }

  proceedWithTemplate(): void {
    if (this.selectedTemplate) {
      this.showTemplateForm = true;
    }
  }

  goBackToSelection(): void {
    this.showTemplateForm = false;
    this.selectedTemplate = null;
    this.templates.forEach(t => t.selected = false);
  }

  addWorkExperience(): void {
    this.formData.workExperience.push({
      jobTitle: '',
      company: '',
      startDate: '',
      endDate: '',
      description: ''
    });
  }

  addEducation(): void {
    this.formData.education.push({
      degree: '',
      institution: '',
      startDate: '',
      endDate: ''
    });
  }

  addSkill(skill: string): void {
    if (skill && !this.formData.skills.includes(skill)) {
      this.formData.skills.push(skill);
    }
  }

  removeSkill(index: number): void {
    this.formData.skills.splice(index, 1);
  }

  generateCV(): void {
    console.log('Generating CV with data:', this.formData);
    // Here you would typically send the data to a service to generate the CV
  }
  
}