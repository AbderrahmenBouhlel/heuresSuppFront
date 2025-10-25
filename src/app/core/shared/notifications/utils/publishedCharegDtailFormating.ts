import { ChargePublishedCtx } from "../data/models/models";


export function buildChargePublishedSummary(ctx: ChargePublishedCtx): string {
  return `Teaching loads for academic year ${ctx.academicYearCode} have been published. Please review your assignments.`;
}