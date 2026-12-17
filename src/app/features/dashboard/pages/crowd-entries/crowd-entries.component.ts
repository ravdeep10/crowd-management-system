import { Component, OnDestroy, OnInit } from '@angular/core';
import { PageEvent } from '@angular/material/paginator';
import { Subject, takeUntil } from 'rxjs';

import { DashboardService } from '../../services/dashboard.service';
import { SiteService } from '../../services/site.service';
import { Site } from '../../models/site.model';
import {
  EntryExitRecord,
  EntryExitResponse,
} from '../../models/entry-exit.model';

@Component({
  selector: 'app-crowd-entries',
  templateUrl: './crowd-entries.component.html',
  styleUrls: ['./crowd-entries.component.scss'],
})
export class CrowdEntriesComponent implements OnInit, OnDestroy {
  private destroy$ = new Subject<void>();

  records: EntryExitRecord[] = [];

  displayedColumns: string[] = [
    'personName',
    'gender',
    'zoneName',
    'severity',
    'entryLocal',
    'exitLocal',
    'dwellMinutes',
  ];

  selectedSite: Site | null = null;

  loading = false;
  errorMessage = '';

  totalRecords = 0;
  pageSize = 50;
  pageNumber = 1;

  // Initial reporting period: calendar year 2026
  fromUtc = 0;
toUtc = 0;
  startDate: Date | null = new Date(2026, 0, 1);
  endDate: Date | null = new Date(2026, 11, 31);

  constructor(
    private dashboardService: DashboardService,
    private siteService: SiteService,
  ) {}

  ngOnInit(): void {
    this.siteService.selectedSite$
      .pipe(takeUntil(this.destroy$))
      .subscribe((site) => {
        this.selectedSite = site;
        this.pageNumber = 1;

        if (site) {
          this.updateUtcRange();
          this.loadRecords();
        } else {
          this.records = [];
          this.totalRecords = 0;
        }
      });
  }

  private getUtcTimestamp(date: Date, timezone: string): number {
    const year = date.getFullYear();
    const month = date.getMonth();
    const day = date.getDate();

    const targetUtc = Date.UTC(year, month, day);
    let result = targetUtc;

    const formatter = new Intl.DateTimeFormat('en-GB', {
      timeZone: timezone,
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hourCycle: 'h23',
    });

    for (let i = 0; i < 3; i++) {
      const parts = formatter.formatToParts(new Date(result));

      const values: Record<string, number> = {};

      parts.forEach((part) => {
        if (part.type !== 'literal') {
          values[part.type] = Number(part.value);
        }
      });

      const representedUtc = Date.UTC(
        values['year'],
        values['month'] - 1,
        values['day'],
        values['hour'],
        values['minute'],
        values['second'],
      );

      result += targetUtc - representedUtc;
    }

    return result;
  }

  private updateUtcRange(): void {
    if (!this.startDate || !this.endDate || !this.selectedSite) {
      return;
    }

    const timezone = this.selectedSite.timezone;

    this.fromUtc = this.getUtcTimestamp(this.startDate, timezone);

    const nextDay = new Date(
      this.endDate.getFullYear(),
      this.endDate.getMonth(),
      this.endDate.getDate() + 1,
    );

    this.toUtc = this.getUtcTimestamp(nextDay, timezone) - 1;
  }

  applyDateFilter(): void {
    if (!this.startDate || !this.endDate) {
      return;
    }

    if (this.startDate > this.endDate) {
      this.errorMessage = 'Start date cannot be after end date.';
      return;
    }

    this.updateUtcRange();
    this.pageNumber = 1;
    this.loadRecords();
  }

  resetDateFilter(): void {
    this.startDate = new Date(2026, 0, 1);
    this.endDate = new Date(2026, 11, 31);

    this.updateUtcRange();
    this.pageNumber = 1;
    this.loadRecords();
  }

  loadRecords(): void {
    if (!this.selectedSite) {
      return;
    }

    this.loading = true;
    this.errorMessage = '';

    const payload = {
      siteId: this.selectedSite.siteId,
      fromUtc: this.fromUtc,
      toUtc: this.toUtc,
      pageSize: this.pageSize,
      pageNumber: this.pageNumber,
    };

    this.dashboardService
      .getEntryExitRecords(payload)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (response: EntryExitResponse) => {
          this.records = response.records || [];
          this.totalRecords = response.totalRecords;
          this.loading = false;
        },
        error: (error) => {
          console.error('Entry-exit API error:', error);
          this.errorMessage = 'Unable to load crowd entries. Please try again.';
          this.loading = false;
        },
      });
  }

  onPageChange(event: PageEvent): void {
    this.pageSize = event.pageSize;

    // Angular Material pageIndex is 0-based.
    // API pageNumber is 1-based.
    this.pageNumber = event.pageIndex + 1;

    this.loadRecords();
  }

  getDwellTime(minutes: number | null): string {
    if (minutes === null || minutes === undefined) {
      return 'In progress';
    }

    return `${minutes.toFixed(1)} min`;
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
