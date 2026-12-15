import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DemographicsTimelineComponent } from './demographics-timeline.component';

describe('DemographicsTimelineComponent', () => {
  let component: DemographicsTimelineComponent;
  let fixture: ComponentFixture<DemographicsTimelineComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [DemographicsTimelineComponent]
    });
    fixture = TestBed.createComponent(DemographicsTimelineComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
