import { normalizeApiError } from '../src/services/apiError';

describe('normalizeApiError', () => {
  it('handles network and timeout errors', () => {
    expect(
      normalizeApiError({
        status: 'FETCH_ERROR',
        error: 'TypeError: Network request failed',
      }),
    ).toMatchObject({
      status: 'FETCH_ERROR',
      message: expect.stringMatching(/network/i),
    });
    expect(
      normalizeApiError({ status: 'TIMEOUT_ERROR', error: 'AbortError' }),
    ).toMatchObject({
      status: 'TIMEOUT_ERROR',
      message: expect.stringMatching(/timed out/i),
    });
  });

  it('prefers a message from the response body', () => {
    expect(
      normalizeApiError({ status: 422, data: { message: 'Email is taken' } })
        .message,
    ).toBe('Email is taken');
    expect(
      normalizeApiError({
        status: 400,
        data: { errors: [{ message: 'Bad field' }] },
      }).message,
    ).toBe('Bad field');
    expect(
      normalizeApiError({ status: 400, data: { error: 'invalid_grant' } })
        .message,
    ).toBe('invalid_grant');
  });

  it('falls back to status-based messages', () => {
    expect(normalizeApiError({ status: 404, data: {} }).message).toMatch(
      /find/i,
    );
    expect(normalizeApiError({ status: 503, data: '<html>' }).message).toMatch(
      /server/i,
    );
    expect(normalizeApiError({ status: 418, data: null }).message).toBe(
      'Request failed (418).',
    );
  });

  it('handles parsing, custom and serialized errors', () => {
    expect(
      normalizeApiError({
        status: 'PARSING_ERROR',
        originalStatus: 200,
        data: 'x',
        error: 'SyntaxError',
      }),
    ).toMatchObject({
      status: 200,
    });
    expect(
      normalizeApiError({ status: 'CUSTOM_ERROR', error: 'Nope' }).message,
    ).toBe('Nope');
    expect(
      normalizeApiError({ name: 'Error', message: 'Boom', code: 'E1' }),
    ).toEqual({ status: 'E1', message: 'Boom' });
    expect(normalizeApiError(undefined).message).toBe('Something went wrong.');
  });
});
