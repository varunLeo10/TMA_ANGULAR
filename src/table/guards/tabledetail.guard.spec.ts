import { TestBed } from '@angular/core/testing';
import { CanActivateFn } from '@angular/router';

import { tabledetailGuard } from './tabledetail.guard';

describe('tabledetailGuard', () => {
  const executeGuard: CanActivateFn = (...guardParameters) => 
      TestBed.runInInjectionContext(() => tabledetailGuard(...guardParameters));

  beforeEach(() => {
    TestBed.configureTestingModule({});
  });

  it('should be created', () => {
    expect(executeGuard).toBeTruthy();
  });
});
