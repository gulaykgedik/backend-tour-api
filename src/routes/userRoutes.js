import express from 'express';
import { deleteMe, updateMe, getMe, updateUser,createUser,deleteUser,getUser,getAllUsers } from '../controllers/userController.js';
import { authorizeRoles, protect } from '../middlewares/protect.js';
import upload, { resize } from '../utils/upload.js';

const router = express.Router();

router.delete('/delete-me',protect, deleteMe);

router.patch('/update-me',protect, upload.single('photo'), resize, updateMe);

router.get('/get-me',protect, getMe);

router.use(protect, authorizeRoles(["admin"])); // bu router'dan sonra gelen tüm route'larda protect middleware'i çalışır

router.route('/').get(getAllUsers).post(createUser);

router.route('/:id').get(getUser).patch(updateUser).delete(deleteUser);


export default router;