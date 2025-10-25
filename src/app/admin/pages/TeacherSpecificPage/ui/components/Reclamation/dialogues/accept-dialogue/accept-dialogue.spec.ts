import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AcceptDialogue } from './accept-dialogue';

describe('AcceptDialogue', () => {
  let component: AcceptDialogue;
  let fixture: ComponentFixture<AcceptDialogue>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AcceptDialogue]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AcceptDialogue);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
