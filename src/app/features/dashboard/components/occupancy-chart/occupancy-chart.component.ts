import { Component, Input } from '@angular/core';
import { ChartConfiguration } from 'chart.js';

@Component({
  selector: 'app-occupancy-chart',
  templateUrl: './occupancy-chart.component.html',
  styleUrls: ['./occupancy-chart.component.scss']
})
export class OccupancyChartComponent {

  @Input() labels: string[] = [];
  @Input() values: number[] = [];

  get lineChartData(): ChartConfiguration<'line'>['data'] {
    return {
      labels: this.labels,
      datasets: [{
        label: 'Occupancy',
        data: this.values,
        borderColor: '#80b8b7',
        backgroundColor: 'rgba(128, 184, 183, 0.12)',
        fill: true,
        tension: 0.35,
        pointRadius: 0,
        pointHoverRadius: 5
      }]
    };
  }

  lineChartOptions: ChartConfiguration<'line'>['options'] = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false
      }
    },
    scales: {
      x: {
        title: {
          display: true,
          text: 'Time'
        },
        grid: {
          color: '#f0f0f0'
        },
        border: {
          dash: [3, 3]
        }
      },
      y: {
        beginAtZero: true,
        title: {
          display: true,
          text: 'Count'
        },
        grid: {
          color: '#eeeeee'
        },
        border: {
          dash: [3, 3]
        }
      }
    }
  };
}
