import type { FetchBaseQueryError } from '@reduxjs/toolkit/query';
import type { SerializedError } from '@reduxjs/toolkit';

/** A UI-friendly error shape for anything an RTK Query hook can return. */
export interface ApiError {
  /** HTTP status, or an RTK Query error kind like 'FETCH_ERROR'. */
  status: number | string;
  message: string;
  data?: unknown;
}

const STATUS_MESSAGES: Record<number, string> = {
  400: 'The request was invalid.',
  401: 'Your session has expired. Please sign in again.',
  403: "You don't have permission to do that.",
  404: 'We couldn’t find what you were looking for.',
  408: 'The request timed out. Please try again.',
  409: 'That conflicts with the current state. Refresh and try again.',
  422: 'Some of the information provided is invalid.',
  429: 'Too many requests. Please wait a moment and try again.',
};

const isFetchBaseQueryError = (e: unknown): e is FetchBaseQueryError =>
  typeof e === 'object' && e !== null && 'status' in e;

/** Pull a message out of common API error bodies ({message}, {error}, {errors:[...]}) */
const messageFromBody = (data: unknown): string | undefined => {
  if (
    typeof data === 'string' &&
    data.trim() &&
    data.length < 300 &&
    !data.trim().startsWith('<')
  ) {
    return data.trim();
  }
  if (typeof data !== 'object' || data === null) {
    return undefined;
  }
  const body = data as Record<string, unknown>;
  for (const key of ['message', 'error', 'detail', 'title']) {
    if (typeof body[key] === 'string' && (body[key] as string).trim()) {
      return (body[key] as string).trim();
    }
  }
  if (Array.isArray(body.errors) && body.errors.length) {
    const first = body.errors[0] as unknown;
    if (typeof first === 'string') {
      return first;
    }
    if (
      typeof first === 'object' &&
      first &&
      typeof (first as { message?: unknown }).message === 'string'
    ) {
      return (first as { message: string }).message;
    }
  }
  return undefined;
};

export const normalizeApiError = (
  error: FetchBaseQueryError | SerializedError | undefined | null,
): ApiError => {
  if (!error) {
    return { status: 'UNKNOWN_ERROR', message: 'Something went wrong.' };
  }

  if (isFetchBaseQueryError(error)) {
    switch (error.status) {
      case 'FETCH_ERROR':
        return {
          status: error.status,
          message: 'Network error. Check your connection and try again.',
        };
      case 'TIMEOUT_ERROR':
        return {
          status: error.status,
          message: 'The request timed out. Please try again.',
        };
      case 'PARSING_ERROR':
        return {
          status: error.originalStatus,
          message: 'The server sent an unexpected response.',
          data: error.data,
        };
      case 'CUSTOM_ERROR':
        return {
          status: error.status,
          message: error.error || 'Something went wrong.',
          data: error.data,
        };
      default: {
        const status = error.status;
        const message =
          messageFromBody(error.data) ??
          STATUS_MESSAGES[status] ??
          (status >= 500
            ? 'The server had a problem. Please try again later.'
            : `Request failed (${status}).`);
        return { status, message, data: error.data };
      }
    }
  }

  return {
    status: error.code ?? 'UNKNOWN_ERROR',
    message: error.message || 'Something went wrong.',
  };
};
