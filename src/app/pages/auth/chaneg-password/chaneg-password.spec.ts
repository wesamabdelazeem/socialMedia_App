import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ChanegPassword } from './chaneg-password';

describe('ChanegPassword', () => {
  let component: ChanegPassword;
  let fixture: ComponentFixture<ChanegPassword>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ChanegPassword]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ChanegPassword);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
