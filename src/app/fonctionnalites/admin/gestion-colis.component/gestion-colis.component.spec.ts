import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GestionColisComponent } from './gestion-colis.component';

describe('GestionColisComponent', () => {
  let component: GestionColisComponent;
  let fixture: ComponentFixture<GestionColisComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GestionColisComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(GestionColisComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
