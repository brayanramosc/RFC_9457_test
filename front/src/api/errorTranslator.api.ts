import i18next, { type TFunction } from "i18next";
import { ApiProblemError } from "../classes/apiProblemError.class";
import type { TranslatedProblem } from "../interfaces/problemDetails.interface";

export function translateProblem(
  error: unknown,
  t: TFunction,
): TranslatedProblem {
  if (!(error instanceof ApiProblemError)) {
    return {
      message: t("errors:DEFAULT"),
      fieldErrors: {},
      status: 500,
    };
  }

  const { problem } = error;
  const mainKey = `errors:${problem.errorCode}`;

  const message = i18next.exists(mainKey)
    ? t(mainKey, { ...problem.params, traceId: problem.traceId })
    : t("errors:DEFAULT");

  const fieldErrors: Record<string, string> = {};
  if (problem.errors?.length) {
    for (const item of problem.errors) {
      const fieldKey = `errors:${item.code}`;
      fieldErrors[item.field] = i18next.exists(fieldKey)
        ? t(fieldKey, { ...item.params })
        : t("errors:DEFAULT");
    }
  }

  return {
    message,
    fieldErrors,
    traceId: problem.traceId,
    status: problem.status,
  };
}
