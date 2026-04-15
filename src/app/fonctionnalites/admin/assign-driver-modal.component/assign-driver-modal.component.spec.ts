import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AssignDriverModalComponent } from './assign-driver-modal.component';

describe('AssignDriverModalComponent', () => {
  let component: AssignDriverModalComponent;
  let fixture: ComponentFixture<AssignDriverModalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AssignDriverModalComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(AssignDriverModalComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
