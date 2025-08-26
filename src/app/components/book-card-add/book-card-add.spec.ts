import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BookCardAdd } from './book-card-add';

describe('BookCardAdd', () => {
  let component: BookCardAdd;
  let fixture: ComponentFixture<BookCardAdd>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BookCardAdd]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BookCardAdd);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
