import { TestBed } from '@angular/core/testing';

import { TransactionDomainService } from './transaction-domain.service';

describe('TransactionDomainService', () => {
  let service: TransactionDomainService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(TransactionDomainService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
