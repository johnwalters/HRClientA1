import { FormsModule } from '@angular/forms';
import { provideRouter } from '@angular/router';
import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddRaceModalComponent } from './add-race-modal.component';

describe('AddRaceModalComponent', () => {
  let component: AddRaceModalComponent;
  let fixture: ComponentFixture<AddRaceModalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AddRaceModalComponent ], imports: [FormsModule], providers: [provideRouter([])]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AddRaceModalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
