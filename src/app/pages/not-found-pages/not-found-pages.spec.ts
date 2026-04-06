import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NotFoundPages } from './not-found-pages';

describe('NotFoundPages', () => {
  let component: NotFoundPages;
  let fixture: ComponentFixture<NotFoundPages>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NotFoundPages]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NotFoundPages);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
