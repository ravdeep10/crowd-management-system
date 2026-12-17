
import { Injectable } from '@angular/core';
import { io, Socket } from 'socket.io-client';
import { Subject } from 'rxjs';
import { environment } from '../../../environments/environment';
import { AuthService } from './auth.service';
import {
  SocketAlertEvent,
  LiveOccupancyEvent
} from '../../features/dashboard/models/socket-events';

@Injectable({
  providedIn: 'root'
})
export class SocketService {
  private socket: Socket;

  private alertSubject = new Subject<SocketAlertEvent>();
  private occupancySubject = new Subject<LiveOccupancyEvent>();

  alert$ = this.alertSubject.asObservable();
  liveOccupancy$ = this.occupancySubject.asObservable();

  constructor(private authService: AuthService) {
    this.socket = io(environment.socketUrl, {
      transports: ['websocket'],
      autoConnect: false,
      // Evaluated on every (re)connect, so the latest token after login is used
      auth: (cb) => cb({ token: this.authService.getToken() })
    });

    this.registerListeners();
  }

  private registerListeners(): void {
    this.socket.on('connect', () => {
      console.log('Socket connected:', this.socket.id);
    });

    this.socket.on('disconnect', (reason) => {
      console.log('Socket disconnected:', reason);
    });

    this.socket.on('connect_error', (error) => {
      console.error('Socket connection error:', error.message);
    });

    // Entry/exit alert events
    this.socket.on('alert', (data: SocketAlertEvent) => {
      console.log('ALERT EVENT:', data);
      this.alertSubject.next(data);
    });

    // Live occupancy events
    this.socket.on('live_occupancy', (data: LiveOccupancyEvent) => {
      console.log('LIVE OCCUPANCY EVENT:', data);
      this.occupancySubject.next(data);
    });
  }

  connect(): void {
    if (!this.authService.getToken()) {
      console.warn('Socket not connected: no auth token found');
      return;
    }

    if (!this.socket.connected) {
      this.socket.connect();
    }
  }

  disconnect(): void {
    if (this.socket.connected) {
      this.socket.disconnect();
    }
  }

  isConnected(): boolean {
    return this.socket.connected;
  }
}
