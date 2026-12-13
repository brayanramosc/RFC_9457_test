import axios, { AxiosError } from "axios";
import { ApiProblemError } from "../classes/apiProblemError.class";
import type { ProblemDetails } from "../interfaces/problemDetails.interface";

export const apiClient = axios.create({
  baseURL: "http://localhost:3000/api",
  timeout: 5_000,
  headers: {
    "Content-Type": "application/json",
  },
});

apiClient.interceptors.response.use(
  (response) => response,
  (error: unknown) => {
    if (!axios.isAxiosError(error)) {
      return Promise.reject(
        new ApiProblemError({
          type: "about:blank",
          title: "Client Runtime Error",
          status: 0,
          errorCode: "CLIENT_ERROR",
        }),
      );
    }

    const axiosError = error as AxiosError<ProblemDetails>;
    console.log("🚀 ~ axiosError:", axiosError);

    if (!axiosError.response) {
      const isTimeout = axiosError.code === "ECONNABORTED";
      return Promise.reject(
        new ApiProblemError({
          type: "about:blank",
          title: isTimeout ? "Request Timeout" : "Network Error",
          status: 0,
          errorCode: isTimeout ? "NETWORK_TIMEOUT" : "NETWORK_OFFLINE",
        }),
      );
    }

    const contentType = String(
      axiosError.response.headers["content-type"] ?? "",
    );
    if (
      contentType.includes("application/problem+json") &&
      axiosError.response.data
    ) {
      return Promise.reject(new ApiProblemError(axiosError.response.data));
    }

    return Promise.reject(
      new ApiProblemError({
        type: "about:blank",
        title: axiosError.response.statusText || "Unexpected Gateway Error",
        status: axiosError.response.status,
        errorCode: "GATEWAY_ERROR",
      }),
    );
  },
);
