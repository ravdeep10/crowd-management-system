import { Component, Input } from '@angular/core';
import { ChartConfiguration } from 'chart.js';

@Component({
  selector: 'app-demographics',
  templateUrl: './demographics.component.html',
  styleUrls: ['./demographics.component.scss']
})
export class DemographicsComponent {

  @Input() averageMale: number | null = null;
  @Input() averageFemale: number | null = null;

  get chartData(): ChartConfiguration<'doughnut'>['data'] {
    return {
      labels: ['Male', 'Female'],
      datasets: [{
        data: [
          this.averageMale ?? 0,
          this.averageFemale ?? 0
        ],
        backgroundColor: ['#80b7b6', '#b3e1e2'],
        borderWidth: 3,
        borderColor: '#ffffff',
        hoverOffset: 5
      }]
    };
  }

  chartOptions: ChartConfiguration<'doughnut'>['options'] = {
    responsive: true,
    maintainAspectRatio: false,
    cutout: '75%',
    plugins: {
      legend: {
        display: false
      }
    }
  };
}
