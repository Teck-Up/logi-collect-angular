import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GestionChauffeursComponent } from './gestion-chauffeurs.component';

describe('GestionChauffeursComponent', () => {
  let component: GestionChauffeursComponent;
  let fixture: ComponentFixture<GestionChauffeursComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GestionChauffeursComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(GestionChauffeursComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
