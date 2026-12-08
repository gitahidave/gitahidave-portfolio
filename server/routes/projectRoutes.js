import Project from '../models/Project.js';
import createCrudRouter from '../middleware/createCrudRouter.js';

export default createCrudRouter(Project, 'project', { createdAt: -1 });