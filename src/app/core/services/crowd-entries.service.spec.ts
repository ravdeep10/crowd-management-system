import { TestBed } from '@angular/core/testing';

import { CrowdEntriesService } from './crowd-entries.service';

describe('CrowdEntriesService', () => {
  let service: CrowdEntriesService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CrowdEntriesService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
