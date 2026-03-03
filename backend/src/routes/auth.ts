import { Router, Request, Response } from 'express';
import { getKiteClient } from '../services/kite';

const router = Router();

// Step 1: Get Kite login URL
router.get('/login', (_req: Request, res: Response) => {
  const kite = getKiteClient();
  const loginUrl = kite.getLoginURL();
  res.json({ loginUrl });
});

// Step 2: Exchange request token for access token (called after Kite redirects back)
router.post('/session', async (req: Request, res: Response) => {
  const { request_token } = req.body;
  if (!request_token) {
    res.status(400).json({ error: 'request_token is required' });
    return;
  }
  try {
    const kite = getKiteClient();
    const session = await kite.generateSession(request_token, process.env.KITE_API_SECRET!);
    kite.setAccessToken(session.access_token);
    res.json({ access_token: session.access_token, user: session.user_name });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// Get user profile
router.get('/profile', async (req: Request, res: Response) => {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) { res.status(401).json({ error: 'Unauthorized' }); return; }
  try {
    const kite = getKiteClient();
    kite.setAccessToken(token);
    const profile = await kite.getProfile();
    res.json(profile);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
