import mongoose from 'mongoose';

mongoose.connect('mongodb+srv://admin:admin123@cluster0.h9fzijr.mongodb.net/chat?appName=Cluster0')
.then(()=>{console.log('Mongodb Connected')})
.catch((err)=>{console.log(err)})