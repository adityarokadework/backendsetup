import {createUser , getUsers , updateUser , deleteUser} from '../controllers/userController.js';

import express from "express";

const router = express.Router();

router.get('/get_all_users' , getUsers);
router.post('/create_user' , createUser);
router.put('/:id' , updateUser );
router.delete('/:id' , deleteUser);

export default router;

