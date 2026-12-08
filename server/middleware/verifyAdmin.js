import { timingSafeEqual } from 'node:crypto';

export default function verifyAdmin(req, res, next) {
    const providedSecret = req.get('x-admin-secret');
    const adminSecret = process.env.ADMIN_SECRET;

    if (
        !providedSecret ||
        !adminSecret ||
        Buffer.byteLength(providedSecret) !== Buffer.byteLength(adminSecret) ||
        !timingSafeEqual(Buffer.from(providedSecret), Buffer.from(adminSecret))
    ) {
        return res.status(401).json({ message: 'Unauthorized' });
    }

    next();
}
