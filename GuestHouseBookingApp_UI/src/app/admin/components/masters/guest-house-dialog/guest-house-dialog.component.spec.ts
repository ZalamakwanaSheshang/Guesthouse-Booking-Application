import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GuestHouseDialogComponent } from './guest-house-dialog.component';

describe('GuestHouseDialogComponent', () => {
  let component: GuestHouseDialogComponent;
  let fixture: ComponentFixture<GuestHouseDialogComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [GuestHouseDialogComponent]
    });
    fixture = TestBed.createComponent(GuestHouseDialogComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
