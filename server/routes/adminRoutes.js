import express from 'express';
import verifyAdmin from '../middleware/verifyAdmin.js';

const router = express.Router();

router.post('/verify', verifyAdmin, (req, res) => {
    res.json({ authenticated: true });
});

export default router;
