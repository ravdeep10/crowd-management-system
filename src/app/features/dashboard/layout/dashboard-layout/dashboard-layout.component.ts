import { Component, OnInit, OnDestroy } from '@angular/core';
import { Router } from '@angular/router';

import { AuthService } from '../../../../core/services/auth.service';
import { SiteService } from '../../services/site.service';
import { Site } from '../../models/site.model';
import { SocketService } from 'src/app/core/services/socket.service';

@Component({
  selector: 'app-dashboard-layout',
  templateUrl: './dashboard-layout.component.html',
  styleUrls: ['./dashboard-layout.component.scss'],
})
export class DashboardLayoutComponent implements OnInit, OnDestroy {
  sites: Site[] = [];
  selectedSite: Site | null = null;
  loadingSites = false;
  alertsOpen = false;

  constructor(
    private authService: AuthService,
    private router: Router,
    private siteService: SiteService,
    private socketService: SocketService,
  ) {}

  ngOnInit(): void {
    this.loadSites();
    this.socketService.connect();
  }

  loadSites(): void {
    this.loadingSites = true;

    this.siteService.getSites().subscribe({
      next: (sites) => {
        this.sites = sites;
        this.loadingSites = false;
      },
      error: (error) => {
        console.error('Unable to load sites', error);
        this.loadingSites = false;
      },
    });

    this.siteService.selectedSite$.subscribe((site) => {
      this.selectedSite = site;
    });
  }

  selectSite(site: Site): void {
    this.siteService.setSelectedSite(site);
  }

  toggleAlerts(): void {
    this.alertsOpen = !this.alertsOpen;
  }

  closeAlerts(): void {
    this.alertsOpen = false;
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }

  ngOnDestroy(): void {
    this.socketService.disconnect();
  }
}
