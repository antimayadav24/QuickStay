import express from 'express';
import { subscribeNewsletter, submitContactForm } from '../controllers/marketingController.js';

const marketingRouter = express.Router();

marketingRouter.post('/subscribe', subscribeNewsletter);
marketingRouter.post('/contact', submitContactForm);

export default marketingRouter;
