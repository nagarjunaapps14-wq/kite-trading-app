import { Router, Request, Response } from 'express';
import { authMiddleware } from '../middleware/auth';
import { getKiteClient } from '../services/kite';

const router = Router();
router.use(authMiddleware);

// Get all orders
router.get('/', async (_req: Request, res: Response) => {
  try {
    const orders = await getKiteClient().getOrders();
    res.json(orders);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// Get trades
router.get('/trades', async (_req: Request, res: Response) => {
  try {
    const trades = await getKiteClient().getTrades();
    res.json(trades);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// Place order
router.post('/', async (req: Request, res: Response) => {
  try {
    const { variety, ...params } = req.body;
    const result = await getKiteClient().placeOrder(variety || 'regular', params);
    res.json(result);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// Cancel order
router.delete('/:variety/:orderId', async (req: Request, res: Response) => {
  try {
    const { variety, orderId } = req.params;
    const result = await getKiteClient().cancelOrder(variety, orderId);
    res.json(result);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
