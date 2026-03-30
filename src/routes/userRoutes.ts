import { Router } from 'express';
import {
  createUser,
  getUsers,
  getUserById,
  updateUser,
  deleteUser,
} from '#controllers';
import { validateBody } from '#middleware';
import { userSchema } from '#schemas';

const userRoutes = Router();

userRoutes.route('/').get(getUsers).post(validateBody(userSchema), createUser);

userRoutes
  .route('/:id')
  .get(getUserById)
  .put(validateBody(userSchema), updateUser)
  .delete(deleteUser);

export default userRoutes;
