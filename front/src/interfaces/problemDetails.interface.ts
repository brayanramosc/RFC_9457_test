export type ParamsDetails = Record<string, unknown>;

export interface ValidationErrorDetails {
  field: string;
  code: string;
  params?: ParamsDetails;
}

export interface ProblemDetails {
  type: string;
  title: string;
  status: number;
  detail?: string;
  instance?: string;

  // Extensions
  errorCode: string;
  params?: ParamsDetails;
  errors?: ValidationErrorDetails[];
  traceId?: string;
}

export interface TranslatedProblem {
  message: string;
  fieldErrors: Record<string, string>;
  traceId?: string;
  status: number;
}
