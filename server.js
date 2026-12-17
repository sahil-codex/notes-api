import http from 'node:http';

const server = http.createServer((req, res) => {
  res.writeHead(200,{
     "Content-Type" : "application/json"}
    );
  res.end(JSON.stringify({
    message : "Note api is running",
  }));    
});

server.listen(3000, ()=>{
    console.log("Server is running on http://localhost:3000");
});