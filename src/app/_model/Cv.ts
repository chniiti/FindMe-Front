export interface Cv {
    userId: number;
    competences: Competence;
    educations: Education[];
    experiences: Experience[];
    langues: Langue[];
  }
  
  export interface Competence {
    langageBallsage: string;
    languageProgrammation: string;
    framework: string;
    bibliotheque: string;
    api: string;
    db: string;
    systemExploitation: string;
    conception: string;
    methodologie: string;
    designPattern: string;
    architechture: string;
    outils: string;
  }
  
  export interface Education {
    university: string;
    diplome: string;
    dateDebut: string; // Format YYYY-MM-DD
    dateFin: string;
  }
  
  export interface Experience {
    entreprise: string;
    dateDebut: string;
    dateFin: string;
    poste: string;
    nomProjet: string;
    client: string;
    equipe: string;
    description: string;
    travailRealise: string;
    environnement: string;
  }
  
  export interface Langue {
    name: string;
  }
  