import { AcademicYearForm, validationResult } from "../models/models";
import { academicYearEndValidate, academicYearStartValidate } from "./valideDateFields";
import { semester1EndValidate, semester1StartValidate } from "./valideDateFields";
import { semester2EndValidate, semester2StartValidate } from "./valideDateFields";


export async  function isAcademicYearFormValid(form: AcademicYearForm): Promise<validationResult> {
  const { academicYear, semester1, semester2 } = form;

    // 1️⃣ Check that all fields are non-empty
    const allDates = [
      academicYear.start, academicYear.end,
      semester1.start, semester1.end,
      semester2.start, semester2.end
    ];

    if (allDates.some(d => !d || d === '')) {
      return { valid: false, error: ["Tous les champs de date doivent être remplis."] };
    }
  // Academic year start
  const validators = [
    academicYearStartValidate({
      value: academicYear.start,
      acadEnd: academicYear.end,
      sem1Start: semester1.start,
      sem1End: semester1.end,
      sem2Start: semester2.start,
      sem2End: semester2.end
    }),
    academicYearEndValidate({
      value: academicYear.end,
      acadStart: academicYear.start,
      sem1Start: semester1.start,
      sem1End: semester1.end,
      sem2Start: semester2.start,
      sem2End: semester2.end
    }),
    semester1StartValidate({
      value: semester1.start,
      acadStart: academicYear.start,
      acadEnd: academicYear.end,
      sem1End: semester1.end,
      sem2Start: semester2.start,
      sem2End: semester2.end
    }),
    semester1EndValidate({
      value: semester1.end,
      acadStart: academicYear.start,
      acadEnd: academicYear.end,
      sem1Start: semester1.start,
      sem2Start: semester2.start,
      sem2End: semester2.end
    }),
    semester2StartValidate({
      value: semester2.start,
      acadStart: academicYear.start,
      acadEnd: academicYear.end,
      sem1Start: semester1.start,
      sem1End: semester1.end,
      sem2End: semester2.end
    }),
    semester2EndValidate({
      value: semester2.end,
      acadStart: academicYear.start,
      acadEnd: academicYear.end,
      sem1Start: semester1.start,
      sem1End: semester1.end,
      sem2Start: semester2.start
    })
  ];

  // If any validator returns a string (error), the form is invalid
  for (const validatorRes of validators) {
    if (validatorRes) {
      return { valid: false, error: [validatorRes] };
    }
  }

  // 4️⃣ All validators passed
  return { valid: true };
}