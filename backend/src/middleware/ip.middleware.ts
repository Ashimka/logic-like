import type { Request, Response, NextFunction } from "express";

export function ipMiddleware(
  req: Request,
  res: Response,
  next: NextFunction
): void {
  try {
    const clientIP = getClientIP(req);

    (req as any).clientIP = clientIP;

    next();
  } catch (error) {
    console.error("Ошибка в IP middleware:", error);
    next(error);
  }
}

export function getClientIP(req: Request): string {
  const forwardedFor = req.headers["x-forwarded-for"];
  const cfConnectingIP = req.headers["cf-connecting-ip"];
  const xRealIP = req.headers["x-real-ip"];

  return (
    (Array.isArray(forwardedFor) ? forwardedFor[0] : forwardedFor) ||
    (Array.isArray(cfConnectingIP) ? cfConnectingIP[0] : cfConnectingIP) ||
    (Array.isArray(xRealIP) ? xRealIP[0] : xRealIP) ||
    req.socket.remoteAddress ||
    ""
  );
}

export function validateIPMiddleware(
  req: Request,
  res: Response,
  next: NextFunction
): void {
  const clientIP = (req as any).clientIP;

  if (!clientIP || clientIP === "unknown") {
    res.status(400).json({
      error: "Не удалось определить IP-адрес клиента",
    });
    return;
  }

  next();
}
