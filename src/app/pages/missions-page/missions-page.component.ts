import { Component, OnInit } from '@angular/core';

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
  selector: 'app-missions-page',
  templateUrl: './missions-page.component.html',
  styleUrls: ['./missions-page.component.scss']
})
export class MissionsPageComponent implements OnInit {
  jobs: Job[] = [
    {
      id: 1,
      title: 'OLX',
      company: 'OLX',
      location: 'Bordeaux',
      salary: '1254',
      ref: 'ref_gKlfYW',
      type: 'CDD',
      experience: "4 ans d'expériences",
      description: 'OLX',
      logo: 'assets/images/mission_page/logo_entreprise.png'
    },
    {
      id: 2,
      title: 'Aziz',
      company: 'Aziz',
      location: 'Bordeaux',
      salary: '1254',
      ref: 'ref_gKlfYW',
      type: 'CDD',
      experience: "4 ans d'expériences",
      description: 'OLX',
      logo: 'assets/images/mission_page/logo_entreprise.png'
    },
    {
      id: 3,
      title: 'Amin',
      company: 'Aziz',
      location: 'Bordeaux',
      salary: '1254',
      ref: 'ref_gKlfYW',
      type: 'CDD',
      experience: "4 ans d'expériences",
      description: 'OLX',
      logo: 'assets/images/mission_page/logo_entreprise.png'
    },
    {
      id: 4,
      title: 'khalil',
      company: 'Aziz',
      location: 'Bordeaux',
      salary: '1254',
      ref: 'ref_gKlfYW',
      type: 'CDD',
      experience: "4 ans d'expériences",
      description: 'OLX',
      logo: 'assets/images/mission_page/logo_entreprise.png'
    },
    {
      id: 6,
      title: 'youssef',
      company: 'Aziz',
      location: 'Bordeaux',
      salary: '1254',
      ref: 'ref_gKlfYW',
      type: 'CDD',
      experience: "4 ans d'expériences",
      description: 'OLX',
      logo: 'assets/images/mission_page/logo_entreprise.png'
    },
    // Add more job listings here
  ];

  filteredJobs: Job[] = [];
  selectedJob: Job | null = null;
  hasJobs = true;

  ngOnInit(): void {
    this.filteredJobs = [...this.jobs];
    this.selectedJob = this.jobs.length > 0 ? this.jobs[0] : null;
  }

  onJobSelected(job: Job): void {
    this.selectedJob = job;
  }

  onSearchCriteria(criteria: any) {
    console.log(criteria)
    this.filteredJobs = this.jobs.filter(job => {
      console.log(job)
      console.log(criteria.city)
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
