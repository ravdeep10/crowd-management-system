
import { Component, Input, OnChanges } from '@angular/core';
import { ChartConfiguration } from 'chart.js';

@Component({
  selector: 'app-occupancy-chart',
  templateUrl: './occupancy-chart.component.html',
  styleUrls: ['./occupancy-chart.component.scss']
})
export class OccupancyChartComponent implements OnChanges {
  @Input() labels: string[] = [];
  @Input() values: number[] = [];

  lineChartData: ChartConfiguration<'line'>['data'] = {
    labels: [],
    datasets: [
      {
        label: 'Average Occupancy',
        data: [],
        borderColor: '#3978F6',
        backgroundColor: 'rgba(57, 120, 246, 0.12)',
        fill: true,
        tension: 0.35,
        pointRadius: 3
      }
    ]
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
          text: 'Average occupancy'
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
          ...this.lineChartData.datasets[0],
          data: this.values
        }
      ]
    };
  }
}
