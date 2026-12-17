
import { Component, Input, OnChanges } from '@angular/core';
import { ChartConfiguration } from 'chart.js';

@Component({
  selector: 'app-demographics',
  templateUrl: './demographics.component.html',
  styleUrls: ['./demographics.component.scss']
})
export class DemographicsComponent implements OnChanges {
  @Input() averageMale = 0;
  @Input() averageFemale = 0;

  doughnutChartData: ChartConfiguration<'doughnut'>['data'] = {
    labels: ['Male', 'Female'],
    datasets: [
      {
        data: [0, 0],
        backgroundColor: ['#3978F6', '#E66AA5'],
        hoverOffset: 5
      }
    ]
  };

  doughnutChartOptions: ChartConfiguration<'doughnut'>['options'] = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom'
      }
    }
  };

  ngOnChanges(): void {
    this.doughnutChartData = {
      labels: ['Male', 'Female'],
      datasets: [
        {
          data: [this.averageMale, this.averageFemale],
          backgroundColor: ['#3978F6', '#E66AA5'],
          hoverOffset: 5
        }
      ]
    };
  }
}
