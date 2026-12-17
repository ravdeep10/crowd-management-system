
import { Component, Input, OnChanges } from '@angular/core';
import { ChartConfiguration } from 'chart.js';

@Component({
  selector: 'app-demographics-timeline',
  templateUrl: './demographics-timeline.component.html',
  styleUrls: ['./demographics-timeline.component.scss']
})
export class DemographicsTimelineComponent implements OnChanges {
  @Input() labels: string[] = [];
  @Input() maleValues: number[] = [];
  @Input() femaleValues: number[] = [];

  lineChartData: ChartConfiguration<'line'>['data'] = {
    labels: [],
    datasets: []
  };

  lineChartOptions: ChartConfiguration<'line'>['options'] = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: true,
        position: 'top'
      }
    },
    scales: {
      y: {
        beginAtZero: true,
        title: {
          display: true,
          text: 'Average value'
        }
      },
      x: {
        title: {
          display: true,
          text: 'Time'
        }
      }
    }
  };

  ngOnChanges(): void {
    this.lineChartData = {
      labels: this.labels,
      datasets: [
        {
          label: 'Male',
          data: this.maleValues,
          borderColor: '#3978F6',
          backgroundColor: 'rgba(57, 120, 246, 0.10)',
          tension: 0.35
        },
        {
          label: 'Female',
          data: this.femaleValues,
          borderColor: '#E66AA5',
          backgroundColor: 'rgba(230, 106, 165, 0.10)',
          tension: 0.35
        }
      ]
    };
  }
}
