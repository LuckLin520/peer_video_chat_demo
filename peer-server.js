const { PeerServer } = require("peer");
const fs = require("fs");

const peerServer = PeerServer({
    port: 9006,
    ssl: {
        key: fs.readFileSync('C:\\Users\\Administrator\\Desktop\\self_ssl\\key.pem'),
        cert: fs.readFileSync('C:\\Users\\Administrator\\Desktop\\self_ssl\\cert.pem')
    },
    path: "/myapp",
    key: "mysecurekey123",
    allow_discovery: true
});
console.log("PeerServer running on /myapp")

// openssl req -x509 -newkey rsa:4096  -keyout key.pem -out cert.pem -days 365 -nodes  -subj "/CN=192.168.0.111"  -addext "subjectAltName=IP:192.168.0.111"
// local-ssl-proxy --key key.pem --cert cert.pem --source 9500 --target 5500