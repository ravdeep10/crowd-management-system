import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { DashboardRoutingModule } from './dashboard-routing.module';
import { DashboardComponent } from './dashboard/dashboard.component';
import { OccupancyChartComponent } from './components/occupancy-chart/occupancy-chart.component';
import { DemographicsChartComponent } from './components/demographics-chart/demographics-chart.component';


@NgModule({
  declarations: [
    DashboardComponent,
    OccupancyChartComponent,
    DemographicsChartComponent
  ],
  imports: [
    CommonModule,
    DashboardRoutingModule
  ]
})
export class DashboardModule { }
