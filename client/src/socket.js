import {io} from 'socket.io-client';

export const createSocket=(token)=>{
    return io("http://localhost:9000",{
        auth:{token}
    })
}