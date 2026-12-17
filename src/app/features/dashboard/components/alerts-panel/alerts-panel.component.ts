
import {
  Component,
  OnDestroy,
  OnInit,
  Input,
  Output,
  EventEmitter
} from '@angular/core';

import { Subscription } from 'rxjs';
import { SocketService } from '../../../../core/services/socket.service';
import { SiteService } from '../../services/site.service';
import { SocketAlertEvent } from '../../models/socket-events';

@Component({
  selector: 'app-alerts-panel',
  templateUrl: './alerts-panel.component.html',
  styleUrls: ['./alerts-panel.component.scss']
})
export class AlertsPanelComponent implements OnInit, OnDestroy {

  @Input() open = false;
  @Output() closePanel = new EventEmitter<void>();

  alerts: SocketAlertEvent[] = [];
  selectedSiteId: string | null = null;

  private subscriptions = new Subscription();

  constructor(
    private socketService: SocketService,
    private siteService: SiteService
  ) {}

  ngOnInit(): void {
    this.subscriptions.add(
      this.siteService.selectedSite$.subscribe(site => {
        this.selectedSiteId = site?.siteId ?? null;
        this.alerts = [];
      })
    );

    this.subscriptions.add(
      this.socketService.alert$.subscribe(event => {
        if (event.siteId !== this.selectedSiteId) {
          return;
        }

        if (this.alerts.some(a => a.eventId === event.eventId)) {
          return;
        }

        this.alerts = [event, ...this.alerts].slice(0, 10);
      })
    );
  }

  close(): void {
    this.closePanel.emit();
  }

  getEventDate(timestamp: number): string {
    return new Date(timestamp).toLocaleDateString('en-US', {
      month: 'long',
      day: '2-digit',
      year: 'numeric'
    });
  }

  getEventTime(timestamp: number): string {
    return new Date(timestamp).toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit'
    });
  }

  ngOnDestroy(): void {
    this.subscriptions.unsubscribe();
  }
}
