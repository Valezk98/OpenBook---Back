import express from 'express';
import { userRegister, userLogin } from '../controllers/authController.mjs';
import authMiddleware from '../middleware/authMiddleware.mjs';
import { ssRegisterSchema } from '../schemas/ssRegisterSchema.mjs';
import { validateSchema } from '../middleware/regValidateSchema.mjs';

const router = express.Router();

router.post('/register', validateSchema(ssRegisterSchema), userRegister);
router.post('/login', userLogin)

//ruta temporal para verificar que el user está autenticado
router.get('/verify', authMiddleware, (req, res)=>{
    res.status(200).json({message: 'Usuario autenticado correctamente', user: req.user})
})

export default router;