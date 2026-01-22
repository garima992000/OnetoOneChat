import jwt from 'jsonwebtoken';

const socketAuth=(socket,next)=>{
    try {
        const token=socket.handshake.auth?.token;
        if(!token){
            return next(new Error("No Token provided!!"))
                }
        const decoded=jwt.verify(token,process.env.SECRET_KEY);
        socket.userId=decoded.id;
        socket.email=decoded.email;
        next();
    } catch (error) {
        return next(new Error("Socket Authentication Failed!!"))
    }
}

export default socketAuth;