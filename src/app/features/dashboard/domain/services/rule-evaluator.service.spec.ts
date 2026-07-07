import { TestBed } from '@angular/core/testing';

import { RuleEvaluatorService } from './rule-evaluator.service';

describe('RuleEvaluatorService', () => {
  let service: RuleEvaluatorService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(RuleEvaluatorService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
