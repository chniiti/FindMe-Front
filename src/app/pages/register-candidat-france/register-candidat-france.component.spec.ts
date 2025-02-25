import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RegisterCandidatFranceComponent } from './register-candidat-france.component';

describe('RegisterCandidatFranceComponent', () => {
  let component: RegisterCandidatFranceComponent;
  let fixture: ComponentFixture<RegisterCandidatFranceComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [RegisterCandidatFranceComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(RegisterCandidatFranceComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
