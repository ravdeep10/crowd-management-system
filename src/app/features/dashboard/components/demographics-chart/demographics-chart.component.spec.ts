import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DemographicsChartComponent } from './demographics-chart.component';

describe('DemographicsChartComponent', () => {
  let component: DemographicsChartComponent;
  let fixture: ComponentFixture<DemographicsChartComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [DemographicsChartComponent]
    });
    fixture = TestBed.createComponent(DemographicsChartComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
