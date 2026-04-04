const { Server } = require("socket.io");

async function initSocketServer(httpServer){
    const io = new Server( httpServer,{ /* options */ });

io.on("connection", (socket) => {
  console.log("new socket connection",socket.id);
});

}

module.exports=initSocketServer