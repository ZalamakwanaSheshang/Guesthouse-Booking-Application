import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BedDialogComponent } from './bed-dialog.component';

describe('BedDialogComponent', () => {
  let component: BedDialogComponent;
  let fixture: ComponentFixture<BedDialogComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [BedDialogComponent]
    });
    fixture = TestBed.createComponent(BedDialogComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
