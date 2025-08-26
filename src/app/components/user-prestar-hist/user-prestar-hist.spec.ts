import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UserPrestarHist } from './user-prestar-hist';

describe('UserPrestarHist', () => {
  let component: UserPrestarHist;
  let fixture: ComponentFixture<UserPrestarHist>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UserPrestarHist]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UserPrestarHist);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
