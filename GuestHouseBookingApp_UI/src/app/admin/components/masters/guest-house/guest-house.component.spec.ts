import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GuestHouseComponent } from './guest-house.component';

describe('GuestHouseComponent', () => {
  let component: GuestHouseComponent;
  let fixture: ComponentFixture<GuestHouseComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [GuestHouseComponent]
    });
    fixture = TestBed.createComponent(GuestHouseComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
