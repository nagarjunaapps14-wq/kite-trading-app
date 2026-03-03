import { Router, Request, Response } from 'express';
import { authMiddleware } from '../middleware/auth';
import { getKiteClient } from '../services/kite';

const router = Router();
router.use(authMiddleware);

// Get quotes for instruments e.g. ?instruments=NSE:INFY,NSE:SBIN
router.get('/quotes', async (req: Request, res: Response) => {
  try {
    const instruments = (req.query.instruments as string)?.split(',') || [];
    const quotes = await getKiteClient().getQuote(instruments);
    res.json(quotes);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// Get OHLC
router.get('/ohlc', async (req: Request, res: Response) => {
  try {
    const instruments = (req.query.instruments as string)?.split(',') || [];
    const ohlc = await getKiteClient().getOHLC(instruments);
    res.json(ohlc);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// Get historical data
router.get('/historical/:instrumentToken', async (req: Request, res: Response) => {
  try {
    const { instrumentToken } = req.params;
    const { from, to, interval } = req.query as Record<string, string>;
    const data = await getKiteClient().getHistoricalData(
      Number(instrumentToken),
      interval || 'day',
      from,
      to
    );
    res.json(data);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// Search instruments
router.get('/search', async (req: Request, res: Response) => {
  try {
    const { q } = req.query as { q: string };
    const results = await getKiteClient().searchInstruments(q);
    res.json(results);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
