import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UserCardAdd } from './user-card-add';

describe('UserCardAdd', () => {
  let component: UserCardAdd;
  let fixture: ComponentFixture<UserCardAdd>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UserCardAdd]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UserCardAdd);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
