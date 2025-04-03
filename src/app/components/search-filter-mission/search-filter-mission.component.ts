import { Component, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-search-filter',
  templateUrl: './search-filter-mission.component.html',
  styleUrls: ['./search-filter-mission.component.scss']
})
export class SearchFilterMissionComponent {
  searchText: string = '';
  selectedExperience: string = '';
  selectedCity: string = '';
  selectedSalary: string = '';
  selectedSkills: string = '';

  @Output() searchCriteria = new EventEmitter<any>();

  onSearchInput() {
    this.emitSearchCriteria();
  }

  onFilterChange() {
    this.emitSearchCriteria();
  }

  onSearch() {
    this.emitSearchCriteria();
  }

  emitSearchCriteria() {
    this.searchCriteria.emit({
      searchText: this.searchText,
      experience: this.selectedExperience,
      city: this.selectedCity,
      salary: this.selectedSalary,
      skills: this.selectedSkills
    });
  }
}
