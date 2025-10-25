

import { HttpErrorResponse } from '@angular/common/http';


export interface ApiError {
    status: 'error';
    message: string;       // Human-readable message
    errors: Record<string, string[]>; // Field-specific errors
  }


export interface ApiResponse<T> {
    message: string;
    data: T;

}



export function mapToApiError(err: unknown): ApiError {
  // Network / CORS / server unreachable
  if (err instanceof HttpErrorResponse && err.status === 0) {
    return {
      status: 'error',
      message: 'Serveur injoignable. Vérifiez votre connexion.',
      errors: { network: ['Server unreachable'] }
    };
  }

  // Backend sent the unified ApiError payload
  if (err instanceof HttpErrorResponse && err.error && typeof err.error === 'object') {
    const e = err.error as Partial<ApiError>;
    return {
      status: 'error',
      message: e.message ?? 'Erreur serveur.',
      errors: e.errors ?? { error: ['Erreur serveur'] }
    };
  }

  // Generic Error
  if (err instanceof Error) {
    return { status: 'error', message: err.message, errors: { error: [err.message] } };
  }

  // Fallback
  return { status: 'error', message: 'Erreur inconnue.', errors: { error: ['Unknown error'] } };
}
