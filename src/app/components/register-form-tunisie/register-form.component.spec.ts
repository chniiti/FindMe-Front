import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RegisterFormComponentTunisie } from './register-form.component';



describe('RegisterFormComponent', () => {
  let component: RegisterFormComponentTunisie;
  let fixture: ComponentFixture<RegisterFormComponentTunisie>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [RegisterFormComponentTunisie]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(RegisterFormComponentTunisie);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
