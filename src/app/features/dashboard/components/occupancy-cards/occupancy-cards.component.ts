
import { Component, Input } from '@angular/core';

export interface OccupancyMetrics {
  liveOccupancy: number | null;
  todayFootfall: number | null;
  averageDwellTime: string | null;
}

@Component({
  selector: 'app-occupancy-cards',
  templateUrl: './occupancy-cards.component.html',
  styleUrls: ['./occupancy-cards.component.scss'],
})
export class OccupancyCardsComponent {
  @Input() metrics: OccupancyMetrics = {
    liveOccupancy: null,
    todayFootfall: null,
    averageDwellTime: null,
  };
}
