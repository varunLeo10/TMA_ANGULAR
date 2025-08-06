import { TestBed } from '@angular/core/testing';
import { ResolveFn } from '@angular/router';

import { tableviewResolver } from './tableview.resolver';

describe('tableviewResolver', () => {
  const executeResolver: ResolveFn<boolean> = (...resolverParameters) => 
      TestBed.runInInjectionContext(() => tableviewResolver(...resolverParameters));

  beforeEach(() => {
    TestBed.configureTestingModule({});
  });

  it('should be created', () => {
    expect(executeResolver).toBeTruthy();
  });
});
