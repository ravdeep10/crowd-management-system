
export interface SiteZone {
  zoneId: string;
  name: string;
  securityLevel: 'high' | 'medium' | 'low' | string;
}

export interface Site {
  siteId: string;
  name: string;
  city: string;
  country: string;
  timezone: string;
  zones: SiteZone[];
}

export interface AnalyticsRequest {
  siteId: string;
  fromUtc: number;
  toUtc: number;
}
