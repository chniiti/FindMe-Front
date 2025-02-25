import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RegisterFormComponentFrance } from './register-form.component';



describe('RegisterFormComponent', () => {
  let component: RegisterFormComponentFrance;
  let fixture: ComponentFixture<RegisterFormComponentFrance>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [RegisterFormComponentFrance]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(RegisterFormComponentFrance);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
