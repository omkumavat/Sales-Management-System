import express from 'express';
const router = express.Router();
import {searchCustomersController} from '../Controller/Search.js';

router.get('/fetch', searchCustomersController);
export default router;