


import { ApiError } from "../ApiResponse.types";

export function isApiError(error: any): error is ApiError {
    return error && typeof error === 'object' && 'status' in error && 'message' in error;
  }


