import Skill from '../models/Skill.js';
import createCrudRouter from '../middleware/createCrudRouter.js';

export default createCrudRouter(Skill, 'skill', { createdAt: 1 });
