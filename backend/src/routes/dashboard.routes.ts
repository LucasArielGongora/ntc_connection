import { Router } from 'express';
import { getStats, getTecnicosPerformance } from '../controllers/dashboard.controller';
import { authenticateToken, authorizeRoles } from '../middleware/auth';

const router = Router();

router.get('/stats', authenticateToken, authorizeRoles('SUPERVISOR'), getStats);
router.get('/tecnicos', authenticateToken, authorizeRoles('SUPERVISOR'), getTecnicosPerformance);

export default router;