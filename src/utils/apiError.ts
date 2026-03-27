import { ApiMessages } from "../constants/apiMessages.js";
import { HttpStatus } from "../constants/httpStatus.js";

class ApiError extends Error {
  public readonly statusCode: number;
  public readonly code?: string;
  public readonly isOperational: boolean;
  public readonly details?: unknown;

  constructor(
    message: string,
    statusCode: number = HttpStatus.INTERNAL_SERVER_ERROR,
    code: string,
    details?: unknown,
  ) {
    super(message);

    this.statusCode = statusCode;
    this.code = code;
    this.details = details;
    this.isOperational = true;

    Error.captureStackTrace(this, this.constructor);
  }
}

export const BadRequestError = (details?: unknown) =>
  new ApiError(
    ApiMessages.CLIENT_ERROR.BAD_REQUEST,
    HttpStatus.BAD_REQUEST,
    "BAD_REQUEST",
    details,
  );

export const OnChainError = (details?: unknown) =>
  new ApiError(
    "An error occurred during on-chain execution",
    HttpStatus.INTERNAL_SERVER_ERROR,
    "ON_CHAIN_ERROR",
    details,
  );

export { ApiError };
