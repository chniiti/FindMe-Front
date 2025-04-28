import { Component } from '@angular/core';
import { MissionService } from '../../services/mission';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-mission-details',
  templateUrl: './mission-details.component.html',
  styleUrls: ['./mission-details.component.scss']
})
export class MissionDetailsComponent {
  showPostulerCard: boolean = false;
  uploadedFile: File | null = null;
  isDragging = false;
  jobs: any[] = []; // Type the jobs list if possible
  mission_id: string | null = null;

  // Handle file selection from input
  onFileSelected(event: any) {
    const file = event.target.files[0];
    this.validateAndSetFile(file);
  }
  constructor(private missionService: MissionService,
    private activatedRoute: ActivatedRoute) {}
 
  ngOnInit(): void {
    // Extract the mission ID from the route parameter
    this.mission_id = this.activatedRoute.snapshot.paramMap.get('jobId'); // 'id' corresponds to the :id in the route

    // Check if the mission ID exists before making the API call
    if (this.mission_id) {
      this.missionService.getMissionById(Number(this.mission_id)).subscribe(
        (response: any) => {
          this.jobs = [{
            id: response.idMission,
            title: response.descrip_mission.mission_name,
            company: response.descrip_mission.poste,
            location: response.ville.nomdeville,
            salary: response.descrip_mission.salaire,
            ref: response.reference_code,
            type: response.descrip_mission.typeContrat,
            experience: response.profilDemande.annees_experiences + " ans",
            description: response.descrip_mission.description,
            avantages: response.descrip_mission.avantages,
            competences: response.descrip_mission.competencesRequises,
            date_debut: response.descrip_mission.date_debut,
            date_fin: response.descrip_mission.date_fin,
            langue: response.descrip_mission.langue,
            isRemote: response.descrip_mission.isRemote,
            statut: response.descrip_mission.statut,
            nbre_recruteurs: response.descrip_mission.nbre_recruteurs,
            exigences: response.profilDemande.exigences,
            statusMission: response.statusMission,
            createdAt: response.createdAt,
            logo: response.logo,
            archived: response.archived
          }];
          
          
          console.log('✅ Mission récupérée avec succès:', this.jobs);
        },
        (error: any) => {
          console.error('❌ Erreur lors de récupération des missions', error);
        }
      );
    }}
  
  // Handle drag over event
  onDragOver(event: DragEvent) {
    event.preventDefault();
    this.isDragging = true;
  }

  // Handle drag leave event
  onDragLeave(event: DragEvent) {
    this.isDragging = false;
  }

  // Handle drop event
  onDrop(event: DragEvent) {
    event.preventDefault();
    this.isDragging = false;
    
    if (event.dataTransfer?.files.length) {
      const file = event.dataTransfer.files[0];
      this.validateAndSetFile(file);
    }
  }

  // Validate and set file
  validateAndSetFile(file: File) {
    if (!file) return;

    if (file.type !== 'application/pdf') {
      alert('Seuls les fichiers PDF sont acceptés.');
      return;
    }

    if (file.size > 20 * 1024 * 1024) { // 20MB max
      alert('La taille du fichier dépasse la limite de 20 Mo.');
      return;
    }

    this.uploadedFile = file;
  }
  AciverCard(){
    this.showPostulerCard = true;
  }
  DesactiverCard(){
    this.showPostulerCard = false;
    console.log(this.showPostulerCard)
  }
}
