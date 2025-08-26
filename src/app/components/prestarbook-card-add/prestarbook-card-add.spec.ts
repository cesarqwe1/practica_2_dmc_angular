import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PrestarbookCardAdd } from './prestarbook-card-add';

describe('PrestarbookCardAdd', () => {
  let component: PrestarbookCardAdd;
  let fixture: ComponentFixture<PrestarbookCardAdd>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PrestarbookCardAdd]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PrestarbookCardAdd);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
