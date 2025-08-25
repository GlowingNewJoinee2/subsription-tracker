import { Router } from 'express';
import authorize from "../middlewares/auth.middleware.js";
import {getUser, getUsers} from "../controllers/user.controller.js";

const userRouter = Router();

userRouter.get('/', getUsers);

userRouter.get('/:id', authorize, getUser);

userRouter.post('/', (req, res) => res.send({title: 'Get All Users'}));

userRouter.put('/:id', (req, res) => res.send({title: 'Get All Users'}));

userRouter.delete('/:id', (req, res) => res.send({title: 'Get All Users'}));

export default userRouter;
