import express from 'express';
import { registerUser, loginUser, photoUpload } from '../controllers/auth.js';
import { protect } from '../middlewares/authProtect.js';

const router = express.Router();

router.post('/register', registerUser);
router.post('/login', loginUser);
router.post('/photo', protect, photoUpload);

export default router;