// Dades de Firebase per als avisos (notificacions). Serveixen per a les dues apps (bastons i esbart).
// Les trobaràs a Firebase › Configuració del projecte › General › «Les teves aplicacions» (firebaseConfig)
// i a Configuració del projecte › Cloud Messaging › «Certificats push web» (VAPID_KEY).
// No són secretes: es poden posar aquí. La clau privada (el fitxer JSON) NO va aquí: va al full, al menú «Configura els avisos».
self.FIREBASE_CONFIG = {
  apiKey: "AIzaSyDuVitXLz-g_vwzxPbsCE-3JYkN-N2CPEs",
  authDomain: "apps-colles.firebaseapp.com",
  projectId: "apps-colles",
  storageBucket: "apps-colles.firebasestorage.app",
  messagingSenderId: "733946867283",
  appId: "1:733946867283:web:e7184e7ba04667cf4720a6"
};
self.VAPID_KEY = "BB3hlPlF7tLCiNQuILcyKd0jPLP3RtblIE80wH087WpTLT3tIXLRgjXk2LWXpsieoqRmmAy9dFd2PWPwbu2TY6U";
