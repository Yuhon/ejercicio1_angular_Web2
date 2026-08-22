import { TestBed } from '@angular/core/testing';
import { CanDeactivateFn } from '@angular/router';

import { salidaGuard } from './salida-guard';
import { Contacto } from '../contacto/contacto';

describe('salidaGuard', () => {
  const executeGuard: CanDeactivateFn<Contacto> = (...guardParameters) =>
    TestBed.runInInjectionContext(() => salidaGuard(...guardParameters));

  beforeEach(() => {
    TestBed.configureTestingModule({});
  });

  it('should be created', () => {
    expect(executeGuard).toBeTruthy();
  });
});
