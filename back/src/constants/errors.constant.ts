export const ErrorTypes = {
  INSUFFICIENT_FUNDS: "INSUFFICIENT_FUNDS",
  ORDER_ALREADY_PAID: "ORDER_ALREADY_PAID",
  VALIDATION_FAILED: "VALIDATION_FAILED",
} as const;

export type ErrorTypes = (typeof ErrorTypes)[keyof typeof ErrorTypes];
