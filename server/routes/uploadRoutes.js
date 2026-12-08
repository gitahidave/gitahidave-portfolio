import express from 'express';
import multer from 'multer';
import { v2 as cloudinary } from 'cloudinary';
import verifyAdmin from '../middleware/verifyAdmin.js';

const router = express.Router();
const allowedImageTypes = new Set([
    'image/jpeg',
    'image/png',
    'image/webp',
    'image/gif',
]);

const receiveImage = multer({
    storage: multer.memoryStorage(),
    limits: { fileSize: 5 * 1024 * 1024, files: 1 },
    fileFilter: (req, file, callback) => {
        if (!allowedImageTypes.has(file.mimetype)) {
            return callback(new Error('Choose a JPG, PNG, WebP, or GIF image.'));
        }
        callback(null, true);
    },
}).single('image');

router.post('/images', verifyAdmin, (req, res, next) => {
    receiveImage(req, res, (error) => {
        if (!error) return next();
        const statusCode = error.code === 'LIMIT_FILE_SIZE' ? 413 : 400;
        res.status(statusCode).json({ message: error.message });
    });
}, async (req, res) => {
    if (!req.file) {
        return res.status(400).json({ message: 'Select an image to upload.' });
    }

    const { CLOUDINARY_URL, CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, CLOUDINARY_API_SECRET } = process.env;
    const hasCloudinaryUrl = Boolean(CLOUDINARY_URL);
    const hasIndividualCredentials =
        CLOUDINARY_CLOUD_NAME && CLOUDINARY_API_KEY && CLOUDINARY_API_SECRET;
    if (!hasCloudinaryUrl && !hasIndividualCredentials) {
        return res.status(503).json({
            message: 'Cloudinary is not configured. Set CLOUDINARY_URL or all three Cloudinary credential variables on the server.',
        });
    }

    try {
        if (hasCloudinaryUrl) {
            cloudinary.config(true);
        } else {
            cloudinary.config({
                cloud_name: CLOUDINARY_CLOUD_NAME,
                api_key: CLOUDINARY_API_KEY,
                api_secret: CLOUDINARY_API_SECRET,
            });
        }

        const config = cloudinary.config();
        if (!config.cloud_name || !config.api_key || !config.api_secret) {
            throw new Error('Cloudinary credentials are incomplete.');
        }
    } catch (error) {
        console.error('Cloudinary configuration error:', error.message);
        return res.status(503).json({
            message: 'Cloudinary configuration is invalid. Check the server environment and restart the API.',
        });
    }

    try {
        const uploadedImage = await new Promise((resolve, reject) => {
            cloudinary.uploader
                .upload_stream({ folder: 'portfolio' }, (error, result) => {
                    if (error) return reject(error);
                    if (!result?.secure_url) {
                        return reject(new Error('Cloudinary returned no image URL.'));
                    }
                    resolve(result);
                })
                .end(req.file.buffer);
        });

        res.status(201).json({
            url: uploadedImage.secure_url,
            publicId: uploadedImage.public_id,
        });
    } catch (error) {
        console.error('Cloudinary image upload failed:', error.message);
        res.status(502).json({ message: 'Image upload failed. Check the Cloudinary configuration and try again.' });
    }
});

export default router;
