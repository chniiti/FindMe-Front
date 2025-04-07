import { Component, OnInit } from '@angular/core';
import { MissionService } from '../../services/mission';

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
  date_debut: string; 
  date_fin: string;
  langue: string;
  statut: string;
  isRemote: boolean;
  nbre_recruteurs: number;
  exigences: string;
}

@Component({
  selector: 'app-missions-page',
  templateUrl: './missions-page.component.html',
  styleUrls: ['./missions-page.component.scss']
})
export class MissionsPageComponent implements OnInit {
  jobs: Job[] = []; // Initialize as an empty array
  filteredJobs: Job[] = [];
  selectedJob: Job | null = null;
  hasJobs = true;

  constructor(private missionService: MissionService) {}

  ngOnInit(): void {
    this.missionService.getAllMissions().subscribe(
      (response: any) => { // Type the response as 'any' or create a proper interface
        console.log('✅ Mission récuperer avec succès:', response);
        this.jobs = response.map((item: any) => ({
          id: item.idMission,
          title: item.descrip_mission.mission_name,
          company: item.descrip_mission.poste,
          location: item.ville.nomdeville,
          salary: item.descrip_mission.salaire,
          ref: item.reference_code,
          type: item.descrip_mission.typeContrat,
          experience: item.profilDemande.annees_experiences + " ans d'expériences",
          description: item.descrip_mission.description,
          avantages: item.descrip_mission.avantages,
          competences: item.descrip_mission.competencesRequises,
          date_debut: item.descrip_mission.date_debut,
          date_fin: item.descrip_mission.date_fin,
          langue: item.descrip_mission.langue,
          isRemote: item.descrip_mission.isRemote,
          statut: item.descrip_mission.statut,
          nbre_recruteurs: item.descrip_mission.nbre_recruteurs,
          exigences: item.profilDemande.exigences,
          statusMission: item.statusMission,
          createdAt: item.createdAt,
          logo: item.logo,
          archived: item.archived
        }));
        this.filteredJobs = [...this.jobs];
        this.selectedJob = this.jobs.length > 0 ? this.jobs[0] : null;
        this.checkJobs();
      },
      (error: any) => {
        console.error('❌ Erreur lors de récuperer des missions', error);
      }
    );
  }

  onJobSelected(job: Job): void {
    this.selectedJob = job;
  }

  onSearchCriteria(criteria: any) {
    console.log(criteria);
    this.filteredJobs = this.jobs.filter(job => {
      console.log(job);
      console.log(criteria.city);
      const titleMatch = job.title.toLowerCase().includes(criteria.searchText.toLowerCase());
      const companyMatch = job.company.toLowerCase().includes(criteria.searchText.toLowerCase());
      const locationMatch = job.location.toLowerCase() === criteria.city.toLowerCase() || criteria.city === '';
      const experienceMatch = job.experience.toLowerCase() === criteria.experience.toLowerCase() || criteria.experience === '';
      const salaryMatch = job.salary === criteria.salary || criteria.salary=== '';
      const skillsMatch = true; // Add logic for skills if needed

      return (titleMatch || companyMatch) && locationMatch && experienceMatch && salaryMatch && skillsMatch;
    });
    this.checkJobs();
  }

  checkJobs() {
    this.hasJobs = this.filteredJobs.length > 0;
  }
}

