
export interface SocketAlertEvent {
  ts: number;
  eventId: string;
  direction: 'entry' | 'exit';
  personName: string;
  severity: 'high' | 'medium' | 'low';
  zoneName: string;
  zoneId: string;
  siteName: string;
  siteId: string;
  personId: string;
}

export interface LiveOccupancyEvent {
  ts: number;
  siteId: string;
  siteOccupancy: number;
  zoneId: string;
  zoneOccupancy: number;
  genderCount: {
    male: number;
    female: number;
  };
}
