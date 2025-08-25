import Subscription from "../models/subscription.model.js";
import {workFlowClient} from "../config/upstash.js";
import {SERVER_URL} from "../config/env.js";

export const createSubscription = async (req, res, next) => {
    try {
        // console.log(">>>>>>>",req.user._id);
        const subscription = await Subscription.create({
            ...req.body,
            user:req.user._id
        });
         const url = `${SERVER_URL}/api/v1/workflows/subscription/reminder`;

         console.log(url, subscription, subscription._id);

        const { workflowRunId } = await workFlowClient.trigger({
            url: url,
            body: {
                subscriptionId: subscription._id,
            },
            headers: {
                'content-type': 'application/json',
            },
            retries: 0,
        });

        res.status(201).json({success: true, data: subscription, workflowRunId});
    } catch (error) {
        next(error);
    }
};

export const getUserSubscriptions = async (req, res, next) => {
    try {

        const userId = req.user._id;

        const subscriptions = await Subscription.find({user: userId});

        res.status(200).json({success: true, data: subscriptions});

    } catch (error) {
        next(error);
    }
}