import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TeacherSpecifiquePage } from './teacher-specifique-page';

describe('MainTeacherPage', () => {
  let component: TeacherSpecifiquePage;
  let fixture: ComponentFixture<TeacherSpecifiquePage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TeacherSpecifiquePage]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TeacherSpecifiquePage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
