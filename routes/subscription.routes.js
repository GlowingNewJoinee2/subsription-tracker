import { Router } from 'express';
import authorize from "../middlewares/auth.middleware.js";
import {createSubscription, getUserSubscriptions} from "../controllers/subscription.controller.js";

const subscriptionRouter = Router();

subscriptionRouter.get('/', (req, res) => res.send({ title: 'Get All Subscriptions' }));
subscriptionRouter.get('/users/', authorize, getUserSubscriptions);
subscriptionRouter.get('/upcoming-renewals', (req, res) => res.send({ title: 'GET Upcoming Renewals' }));
subscriptionRouter.get('/:id', (req, res) => res.send({ title: 'Get subscription details' }));
subscriptionRouter.post('/', authorize, createSubscription);
subscriptionRouter.put('/:id', (req, res) => res.send({ title: 'Update Subscriptions' }));
subscriptionRouter.delete('/', (req, res) => res.send({ title: 'Delete Subscriptions' }));
subscriptionRouter.put('/', (req, res) => res.send({ title: 'Cancel Subscriptions' }));

export default subscriptionRouter;