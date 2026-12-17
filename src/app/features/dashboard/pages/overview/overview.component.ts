import { Component, OnDestroy, OnInit } from '@angular/core';
import { Subject, Subscription, takeUntil } from 'rxjs';

import { DashboardService } from '../../services/dashboard.service';
import { SiteService } from '../../services/site.service';
import { AnalyticsRequest } from '../../models/site.model';
import { getUtcRange } from '../../utils/date.util';

import { OccupancyMetrics } from '../../components/occupancy-cards/occupancy-cards.component';
import { DashboardAnalyticsResponse } from '../../models/analytics.model';
import { LiveOccupancyEvent } from '../../models/socket-events';
import { SocketService } from 'src/app/core/services/socket.service';

@Component({
  selector: 'app-overview',
  templateUrl: './overview.component.html',
  styleUrls: ['./overview.component.scss'],
})
export class OverviewComponent implements OnInit, OnDestroy {

  avgDwellMinutes = 0;
  dwellRecords = 0;
  totalFootfall = 0;

  occupancyLabels: string[] = [];
  occupancyValues: number[] = [];
  latestOccupancy = 0;

  maleValues: number[] = [];
  femaleValues: number[] = [];
  demographicsLabels: string[] = [];
  private subscriptions = new Subscription();

selectedSiteId: string | null = null;

liveOccupancy = 0;
liveMaleCount = 0;
liveFemaleCount = 0;
lastOccupancyUpdate: Date | null = null;

  averageMale = 0;
  averageFemale = 0;

  private destroy$ = new Subject<void>();

  selectedDate = new Date();
  loading = false;
  errorMessage = '';

  metrics: OccupancyMetrics = {
    liveOccupancy: null,
    todayFootfall: null,
    averageDwellTime: null,
  };

  malePercentage: number | null = null;
  femalePercentage: number | null = null;

  demographicLabels: string[] = [];

  constructor(
    private dashboardService: DashboardService,
    private siteService: SiteService,
    private socketService: SocketService
  ) {}

  ngOnInit(): void {
    this.siteService.selectedSite$
      .pipe(takeUntil(this.destroy$))
      .subscribe((site) => {
        if (site) {
          this.loadDashboard(site.siteId, site.timezone);
        }
      });
      this.subscribeToLiveOccupancy();
  }

  private subscribeToLiveOccupancy(): void {
  const siteSubscription = this.siteService.selectedSite$.subscribe(site => {
    this.selectedSiteId = site?.siteId ?? null;
  });

  const occupancySubscription =
    this.socketService.liveOccupancy$.subscribe(
      (event: LiveOccupancyEvent) => {
        // Ignore events belonging to another selected site.
        if (event.siteId !== this.selectedSiteId) {
          return;
        }

        this.liveOccupancy = event.siteOccupancy;
        this.liveMaleCount = event.genderCount.male;
        this.liveFemaleCount = event.genderCount.female;
        this.lastOccupancyUpdate = new Date(event.ts);

        // Update the existing occupancy card.
        this.metrics = {
          ...this.metrics,
          liveOccupancy: event.siteOccupancy
        };
      }
    );

  this.subscriptions.add(siteSubscription);
  this.subscriptions.add(occupancySubscription);
}
  loadDashboard(siteId: string, timezone: string): void {
    const range = getUtcRange(this.selectedDate, timezone);

    const payload: AnalyticsRequest = {
      siteId,
      fromUtc: range.fromUtc,
      toUtc: range.toUtc,
    };

    this.loading = true;
    this.errorMessage = '';

    this.dashboardService
      .getDashboardData(payload)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (response) => {
          this.mapDashboardData(response);
          this.loading = false;
        },
        error: (error) => {
          console.error('Dashboard API error:', error);
          this.errorMessage = 'Unable to load dashboard data.';
          this.loading = false;
        },
      });
  }

  private mapDashboardData(data: DashboardAnalyticsResponse): void {
    this.avgDwellMinutes = data.dwell.avgDwellMinutes;
    this.dwellRecords = data.dwell.dwellRecords;
    this.totalFootfall = data.footfall.footfall;

    const occupancyBuckets = data.occupancy.buckets || [];

    this.occupancyLabels = occupancyBuckets.map((bucket) =>
      bucket.local.substring(11, 16),
    );

    this.occupancyValues = occupancyBuckets.map((bucket) => bucket.avg);

    this.latestOccupancy = occupancyBuckets.length
      ? occupancyBuckets[occupancyBuckets.length - 1].avg
      : 0;

    const demographicBuckets = data.demographics.buckets || [];

    this.demographicsLabels = demographicBuckets.map((bucket) =>
      bucket.local.substring(11, 16),
    );
    this.metrics = {
      liveOccupancy: data.occupancy.buckets.length
        ? data.occupancy.buckets[data.occupancy.buckets.length - 1].avg
        : null,

      todayFootfall: data.footfall.footfall,

      averageDwellTime: `${data.dwell.avgDwellMinutes.toFixed(1)} min`,
    };
    this.maleValues = demographicBuckets.map((bucket) => bucket.male);

    this.femaleValues = demographicBuckets.map((bucket) => bucket.female);

    const activeBuckets = demographicBuckets.filter(
      (bucket) => bucket.male > 0 || bucket.female > 0,
    );

    if (activeBuckets.length) {
      this.averageMale =
        activeBuckets.reduce((sum, bucket) => sum + bucket.male, 0) /
        activeBuckets.length;

      this.averageFemale =
        activeBuckets.reduce((sum, bucket) => sum + bucket.female, 0) /
        activeBuckets.length;
    } else {
      this.averageMale = 0;
      this.averageFemale = 0;
    }
  }

  onDateChange(date: Date | null): void {
    if (!date) return;

    this.selectedDate = date;

    const site = this.siteService.getSelectedSite();

    if (site) {
      this.loadDashboard(site.siteId, site.timezone);
    }
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
    this.subscriptions.unsubscribe();
  }
}
