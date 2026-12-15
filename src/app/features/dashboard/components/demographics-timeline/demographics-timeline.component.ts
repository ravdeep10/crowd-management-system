import { Component, Input } from '@angular/core';
import { ChartConfiguration } from 'chart.js';

@Component({
  selector: 'app-demographics-timeline',
  templateUrl: './demographics-timeline.component.html',
  styleUrls: ['./demographics-timeline.component.scss']
})
export class DemographicsTimelineComponent {

  @Input() labels: string[] = [];
  @Input() maleValues: number[] = [];
  @Input() femaleValues: number[] = [];

  get chartData(): ChartConfiguration<'line'>['data'] {
    return {
      labels: this.labels,
      datasets: [
        {
          label: 'Male',
          data: this.maleValues,
          borderColor: '#80b7b6',
          backgroundColor: 'rgba(128,183,182,0.10)',
          fill: true,
          tension: 0.35,
          pointRadius: 0
        },
        {
          label: 'Female',
          data: this.femaleValues,
          borderColor: '#a9dfe0',
          backgroundColor: 'rgba(169,223,224,0.10)',
          fill: true,
          tension: 0.35,
          pointRadius: 0
        }
      ]
    };
  }

  chartOptions: ChartConfiguration<'line'>['options'] = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top',
        align: 'end'
      }
    },
    scales: {
      x: {
        title: {
          display: true,
          text: 'Time'
        }
      },
      y: {
        beginAtZero: true,
        title: {
          display: true,
          text: 'Count'
        }
      }
    }
  };
}
