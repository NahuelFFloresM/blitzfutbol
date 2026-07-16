import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BodyCancha } from './body-cancha';

describe('BodyCancha', () => {
  let component: BodyCancha;
  let fixture: ComponentFixture<BodyCancha>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BodyCancha],
    }).compileComponents();

    fixture = TestBed.createComponent(BodyCancha);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
