import express from 'express';
import { login, register } from '../Controllers/AuthController.js';
import { Auth } from '../Middleware/Auth.js';
import { getUsers } from '../Controllers/UserController.js';
const routes=express.Router();

routes.post('/register',register);
routes.post('/login',login);
routes.get('/getUsers',Auth,getUsers);
export default routes;