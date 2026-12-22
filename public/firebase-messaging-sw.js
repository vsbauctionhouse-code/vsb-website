importScripts(
    "https://www.gstatic.com/firebasejs/9.21.0/firebase-app-compat.js"
);
importScripts(
    "https://www.gstatic.com/firebasejs/9.21.0/firebase-messaging-compat.js"
);

const firebaseConfig = {
    apiKey: "AIzaSyCOWeHPipIVPXXS5CtlfrwhrKOyhXOPnSo",
    authDomain: "homiestays-1bf89.firebaseapp.com",
    projectId: "homiestays-1bf89",
    storageBucket: "homiestays-1bf89.firebasestorage.app",
    messagingSenderId: "589021884115",
    appId: "1:589021884115:web:ea6e6b34b176e868656e26"
};


firebase.initializeApp(firebaseConfig);

const messaging = firebase.messaging();

messaging.onBackgroundMessage((payload) => {
    console.log(
        "[firebase-messaging-sw.js] Received background message ",
        payload
    );
    const notificationTitle = payload.notification.title;
    
    const notificationOptions = {
        body: payload.notification.body,
        icon: "/firebase-logo.png",
    };

    self.registration.showNotification(notificationTitle, notificationOptions);
});