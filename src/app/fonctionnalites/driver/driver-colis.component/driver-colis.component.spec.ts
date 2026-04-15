import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DriverColisComponent } from './driver-colis.component';

describe('DriverColisComponent', () => {
  let component: DriverColisComponent;
  let fixture: ComponentFixture<DriverColisComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DriverColisComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(DriverColisComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
