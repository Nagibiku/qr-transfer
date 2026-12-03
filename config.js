// Cấu hình nâng cao. PHẢI khai báo giống hệt renderer/p2p-config.js trong ứng dụng máy tính,
// nếu không hai bên sẽ không tìm thấy nhau. Xem chú thích chi tiết trong file đó.
window.QRT_PEER_OPTIONS = {
  config: {
    iceServers: [
      { urls: 'stun:stun.l.google.com:19302' },
      { urls: 'stun:stun.cloudflare.com:3478' }
      // , { urls: 'turn:turn.example.com:3478', username: 'USER', credential: 'PASSWORD' }
    ]
  }
};
