import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PrestarbookCard } from './prestarbook-card';

describe('PrestarbookCard', () => {
  let component: PrestarbookCard;
  let fixture: ComponentFixture<PrestarbookCard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PrestarbookCard]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PrestarbookCard);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
