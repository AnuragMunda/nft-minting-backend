import type { Request, Response, NextFunction } from "express";
import { ApiError } from "../utils/apiError.js";

export const errorMiddleware = (
  err: any,
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  let statusCode: number = 500;
  let message = "Something went wrong in the server";
  let code: string | undefined;
  let details: unknown;

  if (err instanceof ApiError) {
    statusCode = err.statusCode;
    message = err.message;
    code = err.code;
    details = err.details;

    if (err.details) {
      switch (err.details) {
        case "BasicNFT__MaxSupplyReached":
          message = "Maximum supply reached. Minting blocked.";
          break;
      }
    }
  }

  console.error("ERROR:", err);

  res.status(statusCode).json({
    success: false,
    message,
    code,
    stack: process.env.NODE_ENV === "development" ? err.stack : undefined,
  });
};
