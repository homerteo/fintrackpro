import { TestBed } from '@angular/core/testing';

import { AlertDomainService } from './alert-domain.service';

describe('AlertDomainService', () => {
  let service: AlertDomainService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(AlertDomainService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
