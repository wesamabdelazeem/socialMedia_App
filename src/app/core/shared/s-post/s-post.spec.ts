import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SPost } from './s-post';

describe('SPost', () => {
  let component: SPost;
  let fixture: ComponentFixture<SPost>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SPost]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SPost);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
