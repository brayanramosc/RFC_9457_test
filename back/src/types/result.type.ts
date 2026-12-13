export type Result<T, E> =
  | { isSuccess: true; value: T }
  | { isSuccess: false; error: E };

export const ok = <T>(value: T): Result<T, never> => ({
  isSuccess: true,
  value,
});
export const error = <E>(error: E): Result<never, E> => ({
  isSuccess: false,
  error,
});
