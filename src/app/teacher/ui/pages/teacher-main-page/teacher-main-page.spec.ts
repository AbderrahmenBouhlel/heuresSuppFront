import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TeacherMainPage } from './teacher-main-page';

describe('TeacherMainPage', () => {
  let component: TeacherMainPage;
  let fixture: ComponentFixture<TeacherMainPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TeacherMainPage]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TeacherMainPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
