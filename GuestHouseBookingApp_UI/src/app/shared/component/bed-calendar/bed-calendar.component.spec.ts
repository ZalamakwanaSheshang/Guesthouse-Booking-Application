import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BedCalendarComponent } from './bed-calendar.component';

describe('BedCalendarComponent', () => {
  let component: BedCalendarComponent;
  let fixture: ComponentFixture<BedCalendarComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [BedCalendarComponent]
    });
    fixture = TestBed.createComponent(BedCalendarComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
