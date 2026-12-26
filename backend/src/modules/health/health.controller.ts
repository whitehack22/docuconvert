import { Request, Response } from "express";

export function healthCheck(
  _req: Request,
  res: Response,
) {
  return res.status(200).json({
    success: true,
    message: "DocuConvert API is running.",
    data: {
      application: "DocuConvert",
      status: "healthy",
      timestamp: new Date().toISOString(),
    },
  });
}