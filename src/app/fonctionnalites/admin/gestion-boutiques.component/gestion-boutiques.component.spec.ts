import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GestionBoutiquesComponent } from './gestion-boutiques.component';

describe('GestionBoutiquesComponent', () => {
  let component: GestionBoutiquesComponent;
  let fixture: ComponentFixture<GestionBoutiquesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GestionBoutiquesComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(GestionBoutiquesComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
