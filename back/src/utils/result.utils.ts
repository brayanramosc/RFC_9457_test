import type { Response } from "express";
import type { Result } from "../types/result.type.ts";
import type { ProblemDetails } from "../interfaces/problemDetails.interface.ts";

export function sendResult<T, E>(
  res: Response,
  result: Result<T, E>,
  successStatus = 200,
) {
  if (result.isSuccess) {
    return res.status(successStatus).json(result.value);
  }

  const problem = result.error as ProblemDetails;

  return res
    .status(problem.status)
    .type("application/problem+json")
    .json(problem);
}
