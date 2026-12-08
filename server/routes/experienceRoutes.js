import Experience from '../models/Experience.js';
import createCrudRouter from '../middleware/createCrudRouter.js';

export default createCrudRouter(Experience, 'experience', { createdAt: -1 });
