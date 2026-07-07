import { TestBed } from '@angular/core/testing';

import { RuleDomainService } from './rule-domain-service.service';

describe('RuleDomainService', () => {
  let service: RuleDomainService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(RuleDomainService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
