const http = require("http");

const Server = http.createServer((req, res) => {
  res.end("hello how are you ");
});

const PORT = 5500;
Server.listen(PORT, () => {
  console.log(`server started on port : ${PORT}`);
});
