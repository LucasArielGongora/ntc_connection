import { Router } from 'express';
import authRoutes from './auth.routes';
import visitasRoutes from './visitas.routes';
import materialesRoutes from './materiales.routes';
import dashboardRoutes from './dashboard.routes';

const router = Router();

router.use('/auth', authRoutes);
router.use('/visitas', visitasRoutes);
router.use('/materiales', materialesRoutes);
router.use('/dashboard', dashboardRoutes);

export default router;