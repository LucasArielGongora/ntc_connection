import { Router } from 'express';
import {
  getMateriales,
  createMaterial,
  updateMaterial,
  asignarMaterial,
} from '../controllers/materiales.controller';
import { authenticateToken, authorizeRoles } from '../middleware/auth';

const router = Router();

router.get('/', authenticateToken, getMateriales);
router.post('/', authenticateToken, authorizeRoles('SUPERVISOR'), createMaterial);
router.put('/:id', authenticateToken, authorizeRoles('SUPERVISOR'), updateMaterial);
router.post('/visitas/:id/materiales', authenticateToken, authorizeRoles('TELEFONISTA', 'SUPERVISOR'), asignarMaterial);

export default router;