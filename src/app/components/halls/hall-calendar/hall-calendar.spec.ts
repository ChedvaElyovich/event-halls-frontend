import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HallCalendar } from './hall-calendar';

describe('HallCalendar', () => {
  let component: HallCalendar;
  let fixture: ComponentFixture<HallCalendar>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HallCalendar],
    }).compileComponents();

    fixture = TestBed.createComponent(HallCalendar);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
