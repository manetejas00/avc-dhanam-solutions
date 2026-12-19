import express from 'express';
import { handleIpoRequest } from './ipoFeed.js';

// Keep the Express route backed by the same verified NSE feed used by the
// standalone feed handler. The previous placeholder made /api/ipo return 503
// unconditionally, even when NSE was available.
export const createIpoRouter = (_db) => {
  const router = express.Router();
  router.get('/', async (req, res) => {
    const request = new Request(`${req.protocol}://${req.get('host')}${req.originalUrl}`, {
      method: 'GET',
      headers: Object.fromEntries(Object.entries(req.headers).filter(([, value]) => typeof value === 'string')),
    });
    const response = await handleIpoRequest(request);
    const body = await response.text();
    response.headers.forEach((value, key) => res.setHeader(key, value));
    res.status(response.status).send(body);
  });
  router.use((_req, res) => res.status(405).json({ error: 'Method not allowed' }));
  return router;
};
