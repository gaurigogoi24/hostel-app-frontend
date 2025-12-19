import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AdminHostelsComponent } from './admin-hostels-component';

describe('AdminHostelsComponent', () => {
  let component: AdminHostelsComponent;
  let fixture: ComponentFixture<AdminHostelsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AdminHostelsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AdminHostelsComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
