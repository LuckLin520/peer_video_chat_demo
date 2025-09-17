let peer;
let localStream;
const remoteStreams = {}; // 存储所有远程视频流
const peers = {}; // 存储所有peer连接

// 初始化PeerJS连接
function init() {
    // 为当前用户生成随机ID (如不想随机生成可改为固定ID测试)
    // const peerId = 'user-' + Math.random().toString(36).substr(2, 8);
    const peerId = Math.random().toString(36).slice(2, 4);
    
    peer = new Peer(peerId, {
        host: '192.168.0.111',
        port: 9006,
        path: '/myapp',
        key: 'mysecurekey123',
        debug: 3
    });

    peer.on('open', (id) => {
        console.log('My peer ID is: ' + id);
        document.getElementById('peer-id').textContent = id;
    });

    peer.on('call', (call) => {
        // 接受呼叫并发送我们的媒体流
        call.answer(localStream);
        
        call.on('stream', (remoteStream) => {
            addRemoteStream(call.peer, remoteStream);
        });
        
        // 监听连接关闭
        call.on('close', () => {
            removeRemoteStream(call.peer);
        });
    });

    peer.on('error', (err) => {
        console.error(err);
    });

    // 获取本地媒体流
    navigator.mediaDevices.getUserMedia({ video: true, audio: false })
        .then(stream => {
            localStream = stream;
            const localVideo = document.getElementById('local-video');
            localVideo.srcObject = stream;
        })
        .catch(err => {
            console.error('获取媒体设备失败:', err);
        });
}

// 呼叫其他用户
function callPeer() {
    const remotePeerId = document.getElementById('remote-peer-id').value;
    if (!remotePeerId) return;
    if (peer.id === remotePeerId) return alert('无法呼叫自己');

    
    // 避免重复连接
    if (peers[remotePeerId]) {
        return alert('已经连接到此用户');
    }

    const call = peer.call(remotePeerId, localStream);
    
    call.on('stream', (remoteStream) => {
        addRemoteStream(remotePeerId, remoteStream);
    });
    
    call.on('close', () => {
        removeRemoteStream(remotePeerId);
    });

    peers[remotePeerId] = call;
}

// 添加远程视频流
function addRemoteStream(peerId, stream) {
    if (remoteStreams[peerId]) return;
    
    const videoContainer = document.getElementById('video-container');
    const video = document.createElement('video');
    video.id = `remote-video-${peerId}`;
    video.autoplay = true;
    video.srcObject = stream;
    
    const label = document.createElement('p');
    label.textContent = peerId;
    
    const container = document.createElement('div');
    container.appendChild(label);
    container.appendChild(video);
    
    videoContainer.appendChild(container);
    remoteStreams[peerId] = { video, container };
}

// 移除远程视频流
function removeRemoteStream(peerId) {
    if (remoteStreams[peerId]) {
        const { container } = remoteStreams[peerId];
        container.remove();
        delete remoteStreams[peerId];
        delete peers[peerId];
    }
}

// 切换音频状态
function toggleAudio() {
    if (!localStream) return;
    const audioTracks = localStream.getAudioTracks();
    audioTracks.forEach(track => {
        track.enabled = !track.enabled;
    });
}

// 切换视频状态
function toggleVideo() {
    if (!localStream) return;
    const videoTracks = localStream.getVideoTracks();
    videoTracks.forEach(track => {
        track.enabled = !track.enabled;
    });
}

// 页面加载完成后初始化
window.onload = init;
