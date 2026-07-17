import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ModalSubmit } from './modal-submit';

describe('ModalSubmit', () => {
  let component: ModalSubmit;
  let fixture: ComponentFixture<ModalSubmit>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ModalSubmit],
    }).compileComponents();

    fixture = TestBed.createComponent(ModalSubmit);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
