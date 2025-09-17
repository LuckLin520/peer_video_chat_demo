## 注意
1. 浏览器限制https下才能获取媒体设备
2. peer依赖ws协议，https下会自动（也是必须）访问wss协议

### ps:
- 针对以上问题，在本地开发测试环境可以使用openssl自签证书:
```bash
openssl req -x509 -newkey rsa:4096  -keyout key.pem -out cert.pem -days 365 -nodes  -subj "/CN=192.168.0.111"  -addext "subjectAltName=IP:192.168.0.111"
```
- 对于本地没有nginx或懒得配置的可以使用local-ssl-proxy
```bash
# 安装
npm install local-ssl-proxy -g
# 启动ssl代理
local-ssl-proxy --key key.pem --cert cert.pem --source 9500 --target 5500
```