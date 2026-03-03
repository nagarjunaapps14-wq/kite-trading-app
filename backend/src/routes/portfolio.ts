import { Router, Request, Response } from 'express';
import { authMiddleware } from '../middleware/auth';
import { getKiteClient } from '../services/kite';

const router = Router();
router.use(authMiddleware);

// Holdings
router.get('/holdings', async (_req: Request, res: Response) => {
  try {
    const holdings = await getKiteClient().getHoldings();
    res.json(holdings);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// Positions
router.get('/positions', async (_req: Request, res: Response) => {
  try {
    const positions = await getKiteClient().getPositions();
    res.json(positions);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// Margins
router.get('/margins', async (_req: Request, res: Response) => {
  try {
    const margins = await getKiteClient().getMargins();
    res.json(margins);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
