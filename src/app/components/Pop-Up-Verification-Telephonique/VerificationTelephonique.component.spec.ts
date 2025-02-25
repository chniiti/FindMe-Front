import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VerificationTelephoniqueComponent } from './VerificationTelephonique.component';

describe('VerificationTelephoniqueComponent', () => {
  let component: VerificationTelephoniqueComponent;
  let fixture: ComponentFixture<VerificationTelephoniqueComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [VerificationTelephoniqueComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(VerificationTelephoniqueComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
