const { PeerServer } = require("peer");
const fs = require("fs");

const PORT = 9006
const PATH = "/myapp"
PeerServer({
    port: PORT,
    ssl: {
        key: fs.readFileSync('C:\\Users\\Administrator\\Desktop\\self_ssl\\key.pem'),
        cert: fs.readFileSync('C:\\Users\\Administrator\\Desktop\\self_ssl\\cert.pem')
    },
    path: PATH,
    key: "mysecurekey123",
    allow_discovery: true
});
console.log(`PeerServer running on : 127.0.0.1:${9006}/${PATH}`)
