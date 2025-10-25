import { AcademicYearForm } from "../models/models";
import { validateDate } from "./basicValidator";


export interface AcademicYearEndValidateParams {
  value?: string | null;
  acadStart?: string | null;
  sem1Start?: string | null;
  sem1End?: string | null;
  sem2Start?: string | null;
  sem2End?: string | null;
}

/**
 * Validates that the academic year end date is after related dates.
 * @param dates - An object containing the end date and related dates.
 * @returns null if valid, otherwise an error message string.
 */
export function academicYearEndValidate(dates : AcademicYearEndValidateParams): string | null{
    const {value, acadStart, sem1Start, sem1End, sem2Start, sem2End} = dates;
    return validateDate({
      value,
      comparisons:[
        { campareTo: acadStart || '', message: "La date de fin de l'année académique doit être après sa date de début.", shouldBe: 'gt' },
        { campareTo: sem1Start || '', message: "La date de fin de l'année académique doit être après le début du semestre 1." , shouldBe: 'gt' },
        { campareTo: sem1End || '', message: "La date de fin de l'année académique doit être après la fin du semestre 1.", shouldBe: 'gt' },
        { campareTo: sem2Start || '', message: "La date de fin de l'année académique doit être après le début du semestre 2.", shouldBe: 'gt' },
        { campareTo: sem2End || '', message: "La date de fin de l'année académique doit être après la fin du semestre 2.", shouldBe: 'gte' },
      ]
    });
};



export interface AcademicYearStartValidateParams {
  value?: string | null;
  acadEnd?: string | null;
  sem1Start?: string | null;
  sem1End?: string | null;
  sem2Start?: string | null;
  sem2End?: string | null;
}
/**
 * Validates that the academic year start date is before related dates.
 * @param dates - An object containing the start date and related dates.
 * @returns null if valid, otherwise an error message string.
 */
export function academicYearStartValidate(dates: AcademicYearStartValidateParams): string | null {
  const { value, acadEnd, sem1Start, sem1End, sem2Start, sem2End } = dates;

  return validateDate({
    value,
    comparisons: [
      { campareTo: acadEnd, message: "La date de début de l'année académique doit être avant sa date de fin.", shouldBe: 'lt' },
      { campareTo: sem1Start, message: "La date de début de l'année académique doit être avant le début du semestre 1.", shouldBe: 'lte' },
      { campareTo: sem1End, message: "La date de début de l'année académique doit être avant la fin du semestre 1.", shouldBe: 'lt' },
      { campareTo: sem2Start, message: "La date de début de l'année académique doit être avant le début du semestre 2.", shouldBe: 'lt' },
      { campareTo: sem2End, message: "La date de début de l'année académique doit être avant la fin du semestre 2.", shouldBe: 'lt' }
    ]
  });
}






export interface Semester1StartValidateParams {
  value?: string | null;
  acadStart?: string | null;
  acadEnd?: string | null;
  sem1End?: string | null;
  sem2Start?: string | null;
  sem2End?: string | null;
}

/**
 * Validates that the Semester 1 start date is before related dates.
 * @param dates - An object containing the start date and related dates.
 * @returns null if valid, otherwise an error message string.
 */
export function semester1StartValidate(
  dates: Semester1StartValidateParams
): string | null {
  const { value, acadStart, acadEnd, sem1End, sem2Start, sem2End } = dates;

  return validateDate({
    value,
    comparisons: [
      { campareTo: acadStart || '', message: "La date de début du semestre 1 doit être après le début de l'année académique.", shouldBe: 'gte' },
      { campareTo: acadEnd || '', message: "La date de début du semestre 1 doit être avant la fin de l'année académique.", shouldBe: 'lt' },
      { campareTo: sem1End || '', message: "La date de début du semestre 1 doit être avant sa fin.", shouldBe: 'lt' },
      { campareTo: sem2Start || '', message: "La date de début du semestre 1 doit être avant le début du semestre 2.", shouldBe: 'lt' },
      { campareTo: sem2End || '', message: "La date de début du semestre 1 doit être avant la fin du semestre 2.", shouldBe: 'lt' }
    ]
  });
}





export interface Semester1EndValidateParams {
  value?: string | null;
  acadStart?: string | null;
  acadEnd?: string | null;
  sem1Start?: string | null;
  sem2Start?: string | null;
  sem2End?: string | null;
}

/**
 * Validates that the Semester 1 end date is before related dates.
 * @param dates - An object containing the end date and related dates.
 * @returns null if valid, otherwise an error message string.
 */
export function semester1EndValidate(
  dates: Semester1EndValidateParams
): string | null {
  const { value, acadStart, acadEnd, sem1Start, sem2Start, sem2End } = dates;
  return validateDate({
    value,
    comparisons: [
      { campareTo: acadStart || '', message: "La date de fin du semestre 1 doit être après le début de l'année académique.", shouldBe: 'gt' },
      { campareTo: acadEnd || '', message: "La date de fin du semestre 1 doit être avant la fin de l'année académique.", shouldBe: 'lt' },
      { campareTo: sem1Start || '', message: "La date de fin du semestre 1 doit être après son début.", shouldBe: 'gt' },
      { campareTo: sem2Start || '', message: "La date de fin du semestre 1 doit être avant le début du semestre 2.", shouldBe: 'lt' },
      { campareTo: sem2End || '', message: "La date de fin du semestre 1 doit être avant la fin du semestre 2.", shouldBe: 'lt' }
    ]
  });
}




export interface Semester2StartValidateParams {
  value?: string | null;
  acadStart?: string | null;
  acadEnd?: string | null;
  sem1Start?: string | null;
  sem1End?: string | null;
  sem2End?: string | null;
}

export function semester2StartValidate(dates:Semester2StartValidateParams) : string | null {
  const {value ,acadStart ,acadEnd , sem1Start , sem1End , sem2End} = dates;

  return validateDate({
    value,
    comparisons: [
      {campareTo:acadStart , message: "La date de début du semestre 2 doit être après le début de l'année académique.", shouldBe: 'gt'},
      {campareTo:acadEnd , message: "La date de début du semestre 2 doit être avant la fin de l'année académique.", shouldBe: 'lt'},
      {campareTo:sem1Start , message: "La date de début du semestre 2 doit être après le début du semestre 1.", shouldBe: 'gt'},
      {campareTo:sem1End , message: "La date de début du semestre 2 doit être après la fin du semestre 1.", shouldBe: 'gte'},
      {campareTo:sem2End , message: "La date de début du semestre 2 doit être avant sa fin.", shouldBe: 'lt'},
    ]
  })
}





export interface Semester2EndValidateParams {
  value?: string | null;
  acadStart?: string | null;
  acadEnd?: string | null;
  sem1Start?: string | null;
  sem1End?: string | null;
  sem2Start?: string | null;
}

export function semester2EndValidate(dates:Semester2EndValidateParams) : string | null {
  const {value ,acadStart ,acadEnd , sem1Start , sem1End , sem2Start} = dates;

  return validateDate({
    value,
    comparisons: [
      {campareTo:acadStart , message: "La date de fin du semestre 2 doit être après le début de l'année académique.", shouldBe: 'gt'},
      {campareTo:acadEnd , message: "La date de fin du semestre 2 doit être avant la fin de l'année académique.", shouldBe: 'lte'},
      {campareTo:sem1Start , message: "La fin de début du semestre 2 doit être après le début du semestre 1.", shouldBe: 'gt'},
      {campareTo:sem1End , message: "La date de fin du semestre 2 doit être après la fin du semestre 1.", shouldBe: 'gte'},
      {campareTo:sem2Start , message: "La date de fin du semestre 2 doit être après son début.", shouldBe: 'gt'},
    ]
  })
}


