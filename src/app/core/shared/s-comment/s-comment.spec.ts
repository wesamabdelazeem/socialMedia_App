import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SComment } from './s-comment';

describe('SComment', () => {
  let component: SComment;
  let fixture: ComponentFixture<SComment>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SComment]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SComment);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
