import { Component, Input, Output, EventEmitter } from '@angular/core';
import {Router } from '@angular/router';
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
  selector: 'app-job-card',
  templateUrl: './mission-carte.component.html',
  styleUrl: './mission-carte.component.scss'
})

export class MissionCarteComponent {
  @Input() job!: Job;
  @Output() jobSelected: EventEmitter<Job> = new EventEmitter<Job>();
  @Input() isSelected: boolean = false;
  constructor(private router: Router){}

  selectJob(): void {
    this.jobSelected.emit(this.job);
  }
  viewMission(jobId: number): void {
    this.router.navigate(['/MissionDetails', jobId]);
  }
}
