import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, forkJoin } from 'rxjs';

import { environment } from '../../../../environments/environment';
import { AnalyticsRequest } from '../models/site.model';
import {
  EntryExitRequest,
  EntryExitResponse,
} from '../models/entry-exit.model';

import {
  DwellResponse,
  FootfallResponse,
  OccupancyResponse,
  DemographicsResponse,
  DashboardAnalyticsResponse,
} from '../models/analytics.model';

@Injectable({
  providedIn: 'root',
})
export class DashboardService {
  private readonly API_URL = environment.apiUrl;

  constructor(private http: HttpClient) {}

  getDwellTime(payload: AnalyticsRequest): Observable<DwellResponse> {
    return this.http.post<DwellResponse>(
      `${this.API_URL}/analytics/dwell`,
      payload,
    );
  }

  getFootfall(payload: AnalyticsRequest): Observable<FootfallResponse> {
    return this.http.post<FootfallResponse>(
      `${this.API_URL}/analytics/footfall`,
      payload,
    );
  }

  getOccupancy(payload: AnalyticsRequest): Observable<OccupancyResponse> {
    return this.http.post<OccupancyResponse>(
      `${this.API_URL}/analytics/occupancy`,
      payload,
    );
  }

  getDemographics(payload: AnalyticsRequest): Observable<DemographicsResponse> {
    return this.http.post<DemographicsResponse>(
      `${this.API_URL}/analytics/demographics`,
      payload,
    );
  }

  getDashboardData(
    payload: AnalyticsRequest,
  ): Observable<DashboardAnalyticsResponse> {
    return forkJoin({
      dwell: this.getDwellTime(payload),
      footfall: this.getFootfall(payload),
      occupancy: this.getOccupancy(payload),
      demographics: this.getDemographics(payload),
    });
  }

  getEntryExitRecords(
    payload: EntryExitRequest,
  ): Observable<EntryExitResponse> {
    return this.http.post<EntryExitResponse>(
      `${this.API_URL}/analytics/entry-exit`,
      payload,
    );
  }
  
}
