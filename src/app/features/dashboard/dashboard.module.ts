import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { DashboardRoutingModule } from './dashboard-routing.module';
import { DashboardComponent } from './dashboard/dashboard.component';
import { OccupancyChartComponent } from './components/occupancy-chart/occupancy-chart.component';
import { DemographicsChartComponent } from './components/demographics-chart/demographics-chart.component';
import { DashboardLayoutComponent } from './layout/dashboard-layout/dashboard-layout.component';
import { OverviewComponent } from './pages/overview/overview.component';
import { CrowdEntriesComponent } from './pages/crowd-entries/crowd-entries.component';

import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatMenuModule } from '@angular/material/menu';
import { MatTooltipModule } from '@angular/material/tooltip';
import { OccupancyCardsComponent } from './components/occupancy-cards/occupancy-cards.component';
import { DemographicsComponent } from './components/demographics/demographics.component';
import { DemographicsTimelineComponent } from './components/demographics-timeline/demographics-timeline.component';
import { NgChartsModule } from 'ng2-charts';

import { MatCardModule } from '@angular/material/card';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatTableModule } from '@angular/material/table';
import { MatPaginatorModule } from '@angular/material/paginator';
import { AlertsPanelComponent } from './components/alerts-panel/alerts-panel.component';



@NgModule({
  declarations: [
    DashboardComponent,
    OccupancyChartComponent,
    DemographicsChartComponent,
    DashboardLayoutComponent,
    OverviewComponent,
    CrowdEntriesComponent,
    OccupancyCardsComponent,
    DemographicsComponent,
    DemographicsTimelineComponent,
    AlertsPanelComponent,

  ],
  imports: [
    CommonModule,
    FormsModule,
    DashboardRoutingModule,
    MatIconModule,
    MatButtonModule,
    MatMenuModule,
    MatTooltipModule,
    NgChartsModule,
    MatCardModule,
    MatProgressSpinnerModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatFormFieldModule,
    MatInputModule,
    MatTableModule,
    MatPaginatorModule,
  ],
})
export class DashboardModule {}
