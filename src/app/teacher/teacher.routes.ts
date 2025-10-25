import { Routes} from "@angular/router";
import { TeacherMainPage } from "./ui/pages/teacher-main-page/teacher-main-page";
import { TeacherResolver } from "../core/routing/resolvers/teacher/TeacherResolver";
import { TeacherStore } from "./data/uiStore/TeacherStore";

export const TEACHERS_ROUTES: Routes = [
  {
    path: '',
    component: TeacherMainPage,
    resolve: {init: TeacherResolver},
    providers: [TeacherResolver , TeacherStore],
  },
];


// lifetime: created when you ENTER that route; destroyed when you LEAVE that route (i.e., navigate to a route outside this route’s “island”).
// destroyed when: you navigate away so the route is no longer active.
// use for: data/state that’s only meaningful inside that route (teacher page state, filters, caches, effects reacting to academic year for teacher, etc.)