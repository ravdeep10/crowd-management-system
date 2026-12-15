import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

import { AuthService } from '../../../../core/services/auth.service';
import { SiteService } from '../../services/site.service';
import { Site } from '../../models/site.model';

@Component({
  selector: 'app-dashboard-layout',
  templateUrl: './dashboard-layout.component.html',
  styleUrls: ['./dashboard-layout.component.scss']
})
export class DashboardLayoutComponent implements OnInit {

  sites: Site[] = [];
  selectedSite: Site | null = null;
  loadingSites = false;

  constructor(
    private authService: AuthService,
    private router: Router,
    private siteService: SiteService
  ) {}

  ngOnInit(): void {
    this.loadSites();
  }

  loadSites(): void {
    this.loadingSites = true;

    this.siteService.getSites().subscribe({
      next: sites => {
        this.sites = sites;
        this.loadingSites = false;
      },
      error: error => {
        console.error('Unable to load sites', error);
        this.loadingSites = false;
      }
    });

    this.siteService.selectedSite$.subscribe(site => {
      this.selectedSite = site;
    });
  }

  selectSite(site: Site): void {
    this.siteService.setSelectedSite(site);
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}
