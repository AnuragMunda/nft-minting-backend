import type { Response } from "express";
import { ApiMessages } from "../constants/apiMessages.js";
import { HttpStatus } from "../constants/httpStatus.js";

class ApiResponse {
  static success(
    res: Response,
    statusCode: number = HttpStatus.OK,
    data: null | any = null,
    message: string = "Success",
  ) {
    const response = {
      success: true,
      message,
      ...(data !== null && { data }),
    };

    return res.status(statusCode).json(response);
  }

  /**
   * Send a successful response with data
   * @param {Response} res - Express response object
   * @param {*} data - Response data
   * @param {String} message - Response message
   */
  static ok(
    res: Response,
    data: null | any = null,
    message: string = ApiMessages.SUCCESS.OK,
  ) {
    return this.success(res, HttpStatus.OK, data, message);
  }
}

export default ApiResponse;
