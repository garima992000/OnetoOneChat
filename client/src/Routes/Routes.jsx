import {createBrowserRouter} from 'react-router-dom';
import Login from '../Pages/Login';
import Register from '../Pages/Register';
import Chat from '../Pages/Chat';
import ProtectedRoute from './ProtectedRoute';

export const Routes=createBrowserRouter([
    {
        path:'/login',
        element:<Login/>
    },
    {
        path:'/register',
        element:<Register/>
    },
    {
        path:'/chat',
        element:(
            <ProtectedRoute>
                <Chat/>
            </ProtectedRoute>
        )
    }
])