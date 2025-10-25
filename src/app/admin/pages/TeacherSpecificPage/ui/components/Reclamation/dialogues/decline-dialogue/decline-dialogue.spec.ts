import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DeclineDialogue } from './decline-dialogue';

describe('DeclineDialogue', () => {
  let component: DeclineDialogue;
  let fixture: ComponentFixture<DeclineDialogue>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DeclineDialogue]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DeclineDialogue);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
