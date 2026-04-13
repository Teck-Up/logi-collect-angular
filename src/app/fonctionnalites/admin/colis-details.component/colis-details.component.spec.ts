import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ColisDetailsComponent } from './colis-details.component';

describe('ColisDetailsComponent', () => {
  let component: ColisDetailsComponent;
  let fixture: ComponentFixture<ColisDetailsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ColisDetailsComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(ColisDetailsComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
