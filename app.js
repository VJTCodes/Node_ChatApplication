const express = require('express');
const app = express();
const PORT = process.env.PORT || 4000;
const path = require('path');

//create server 
const server = app.listen(PORT,()=>console.log(`Our chat server on port ${PORT}`))


const io = require('socket.io')(server)
//set puclic folder as static

app.use(express.static(path.join(__dirname,'public')))

let socketConnected = new Set()

//connection event on web socket server
io.on('connection',onConnected);

function onConnected(socket){
    console.log(socket.id);
    socketConnected.add(socket.id)

    io.emit('clients-total',socketConnected.size)


    socket.on('disconnect',()=>{
        console.log('socket disconnected',socket.id)
        socketConnected.delete(socket.id)
          io.emit('clients-total',socketConnected.size)
    })

    socket.on('message',(data)=>{
        console.log(data)
        socket.broadcast.emit('chat-message',data)
    })

    socket.on('feedback',(data)=>{
        socket.broadcast.emit('feedback',data)
    })
}