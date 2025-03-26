import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ModelCv4Component } from './model-cv4.component';

describe('ModelCv4Component', () => {
  let component: ModelCv4Component;
  let fixture: ComponentFixture<ModelCv4Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ModelCv4Component]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(ModelCv4Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
