import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ApplyRoomComponent } from './apply-room-component';

describe('ApplyRoomComponent', () => {
  let component: ApplyRoomComponent;
  let fixture: ComponentFixture<ApplyRoomComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ApplyRoomComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ApplyRoomComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
