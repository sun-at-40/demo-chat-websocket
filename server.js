import express, { json } from 'express';
import { createServer } from 'http';
import { WebSocketServer, WebSocket } from 'ws';
import {fileURLToPath} from 'url';
import { dirname,join } from 'path';

//Create express app and standard HTTP server
const app=express();
const server= createServer(app);

//Create a static path for public folder
const __filename=fileURLToPath(import.meta.url);
const __dirname=dirname(__filename);
app.use(express.static(join(__dirname,'public')));
app.use(json());

//Initialize websocketserver

const wss=new WebSocketServer({server});

//handle websocket connections
wss.on('connection',(socket)=>{
    console.log('A new client connected.');

    //listen for new messages
    socket.on('message', (msg)=>{
        const raw= msg.toString();
        let data;
        try {
            data= JSON.parse(raw);
        } catch (error) {
            data={name: 'unknown', text: raw}            
        }
        console.log(`Received message: ${data.text}. from ${data.name}`);

        //Broadcast the message to all clients.
        const payload=JSON.stringify(data);
        wss.clients.forEach((client)=>{
            if(client.readyState===WebSocket.OPEN){
                client.send(payload);
            }
        })
    })
    socket.on('close',()=>{
        console.log('Client disconnected.');
    })
} )

server.listen(3000,()=>{
    console.log('Serving index and Websoket via port 3000');
})
