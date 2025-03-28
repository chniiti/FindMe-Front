import { Component, Input } from '@angular/core';

interface Job {
  id: number;
  title: string;
  company: string;
  location: string;
  salary: string;
  ref: string;
  type: string;
  experience: string;
  description: string;
  logo: string;
}

@Component({
  selector: 'app-job-description',
  templateUrl: './mission-description.component.html',
  styleUrl: './mission-description.component.scss'
})

export class MissionDescriptionComponent {
    @Input() job!: Job;
    @Input() isEmpty = false;
  }
