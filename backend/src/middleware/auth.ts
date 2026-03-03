import { Request, Response, NextFunction } from 'express';
import { setAccessToken } from '../services/kite';

export function authMiddleware(req: Request, res: Response, next: NextFunction): void {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) {
    res.status(401).json({ error: 'Access token required' });
    return;
  }
  setAccessToken(token);
  next();
}
