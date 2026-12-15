import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OccupancyCardsComponent } from './occupancy-cards.component';

describe('OccupancyCardsComponent', () => {
  let component: OccupancyCardsComponent;
  let fixture: ComponentFixture<OccupancyCardsComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [OccupancyCardsComponent]
    });
    fixture = TestBed.createComponent(OccupancyCardsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
