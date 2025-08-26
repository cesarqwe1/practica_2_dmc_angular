import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PrestarbookList } from './prestarbook-list';

describe('PrestarbookList', () => {
  let component: PrestarbookList;
  let fixture: ComponentFixture<PrestarbookList>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PrestarbookList]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PrestarbookList);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
