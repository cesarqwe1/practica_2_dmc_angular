import { TestBed } from '@angular/core/testing';

import { PrestamoServices } from './prestamo-services';

describe('PrestamoServices', () => {
  let service: PrestamoServices;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(PrestamoServices);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
