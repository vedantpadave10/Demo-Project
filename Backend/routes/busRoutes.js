import express from 'express';
import { getAllBuses, searchBuses } from '../controller/busController.js';

const router = express.Router();

router.get('/all', getAllBuses);
router.post('/search', searchBuses);

export default router;
