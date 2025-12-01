export type Either<T, E extends Error = Error> =
  | { success: true; data: T }
  | { success: false; error: E };

export function success<T>(data: T): Either<T, never> {
  return { success: true, data };
}

export function failure<E extends Error>(error: E): Either<never, E> {
  return { success: false, error };
}
