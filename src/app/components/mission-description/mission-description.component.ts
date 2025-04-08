import { Component, Input } from '@angular/core';
import { Router } from '@angular/router';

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
  avantages: string;
  competences: string[];
  date_debut: string; // ou Date si tu veux le typer comme objet Date
  date_fin: string;
  langue: string;
  statut: string;
  isRemote: boolean;
  nbre_recruteurs: number;
  exigences: string;
}


@Component({
  selector: 'app-job-description',
  templateUrl: './mission-description.component.html',
  styleUrl: './mission-description.component.scss'
})

export class MissionDescriptionComponent {
   constructor(private router: Router){}
    @Input() job!: Job;
    @Input() isEmpty = false;
    viewMission(jobId: number): void {
      this.router.navigate(['/MissionDetails', jobId]);
    }
  }
