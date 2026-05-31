import { Router } from 'express';
import {
  getVisitas,
  createVisita,
  getVisitaById,
  updateVisita,
  asignarTecnico,
  cambiarEstado,
  cancelarVisita,
} from '../controllers/visitas.controller';
import { authenticateToken, authorizeRoles } from '../middleware/auth';

const router = Router();

router.get('/', authenticateToken, getVisitas);
router.post('/', authenticateToken, authorizeRoles('TELEFONISTA', 'SUPERVISOR'), createVisita);
router.get('/:id', authenticateToken, getVisitaById);
router.put('/:id', authenticateToken, authorizeRoles('TELEFONISTA', 'SUPERVISOR'), updateVisita);
router.put('/:id/asignar', authenticateToken, authorizeRoles('TELEFONISTA', 'SUPERVISOR'), asignarTecnico);
router.put('/:id/estado', authenticateToken, cambiarEstado);
router.delete('/:id', authenticateToken, authorizeRoles('TELEFONISTA', 'SUPERVISOR'), cancelarVisita);

export default router;