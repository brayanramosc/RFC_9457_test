import type { ProblemDetails } from "../interfaces/problemDetails.interface";

export class ApiProblemError extends Error {
  public readonly problem: ProblemDetails;

  constructor(problem: ProblemDetails) {
    super(problem.title);
    this.name = "ApiProblemError";
    this.problem = problem;
  }
}
