import express from 'express';
import verifyAdmin from './verifyAdmin.js';

export default function createCrudRouter(Model, label, sort) {
    const router = express.Router();

    router.get('/', async (req, res) => {
        try {
            const query = Model.find();
            if (sort) query.sort(sort);
            res.json(await query);
        } catch (error) {
            res.status(500).json({ message: `Failed to fetch ${label}`, error: error.message });
        }
    });

    router.post('/', verifyAdmin, async (req, res) => {
        try {
            res.status(201).json(await Model.create(req.body));
        } catch (error) {
            res.status(400).json({ message: `Invalid ${label} data`, error: error.message });
        }
    });

    router.put('/:id', verifyAdmin, async (req, res) => {
        try {
            const updated = await Model.findByIdAndUpdate(req.params.id, req.body, {
                new: true,
                runValidators: true,
            });
            if (!updated) return res.status(404).json({ message: `${label} not found` });
            res.json(updated);
        } catch (error) {
            res.status(400).json({ message: `Failed to update ${label}`, error: error.message });
        }
    });

    router.delete('/:id', verifyAdmin, async (req, res) => {
        try {
            const deleted = await Model.findByIdAndDelete(req.params.id);
            if (!deleted) return res.status(404).json({ message: `${label} not found` });
            res.json({ message: `${label} deleted` });
        } catch (error) {
            res.status(400).json({ message: `Failed to delete ${label}`, error: error.message });
        }
    });

    return router;
}
