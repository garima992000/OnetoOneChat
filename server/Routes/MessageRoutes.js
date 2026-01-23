import express from 'express';
import { getMessages } from '../Controllers/MessageController.js';
import { Auth } from '../Middleware/Auth.js';
const routes=express();

routes.get('/:userId',Auth,getMessages);

export default routes;