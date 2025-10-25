import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SemesterRowComponent } from './semester-row-component';

describe('SemesterRowComponent', () => {
  let component: SemesterRowComponent;
  let fixture: ComponentFixture<SemesterRowComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SemesterRowComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SemesterRowComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
