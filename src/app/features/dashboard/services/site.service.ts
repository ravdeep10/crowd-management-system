import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, tap } from 'rxjs';

import { Site } from '../models/site.model';

import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root',
})
export class SiteService {
  private readonly API_URL = environment.apiUrl;

  private sitesSubject = new BehaviorSubject<Site[]>([]);
  private selectedSiteSubject = new BehaviorSubject<Site | null>(null);

  sites$ = this.sitesSubject.asObservable();
  selectedSite$ = this.selectedSiteSubject.asObservable();

  constructor(private http: HttpClient) {}

  getSites(): Observable<Site[]> {
    return this.http.get<Site[]>(`${this.API_URL}/sites`).pipe(
      tap((sites) => {
        this.sitesSubject.next(sites);

        if (sites.length) {
          const current = this.selectedSiteSubject.value;

          const selected =
            sites.find((site) => site.siteId === current?.siteId) || sites[0];

          this.setSelectedSite(selected);
        } else {
          this.setSelectedSite(null);
        }
      }),
    );
  }

  setSelectedSite(site: Site | null): void {
    this.selectedSiteSubject.next(site);
  }

  getSelectedSite(): Site | null {
    return this.selectedSiteSubject.value;
  }
}
