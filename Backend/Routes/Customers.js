import express from 'express';
const router = express.Router();
import { fetchCustomers,fetchStatsData,getFilterOptions } from '../Controller/loadDataPage.js';

router.get('/fetch', fetchCustomers);
router.get('/stats', fetchStatsData);
router.get('/filters/options', getFilterOptions);

export default router;