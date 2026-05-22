importScripts("https://www.gstatic.com/firebasejs/10.13.2/firebase-app-compat.js");
importScripts("https://www.gstatic.com/firebasejs/10.13.2/firebase-messaging-compat.js");

firebase.initializeApp({
  apiKey: "AIzaSyDV2PyLqqd88Y5Qgg72L0VobM_c2Yv8KG4",
  authDomain: "todo-notification-app.firebaseapp.com",
  projectId: "todo-notification-app",
  storageBucket: "todo-notification-app.firebasestorage.app",
  messagingSenderId: "412609160598",
  appId: "1:412609160598:web:c37692651869ce0d7829b7",
  measurementId: "G-TWLQLNMGP8"
});

const messaging = firebase.messaging();

messaging.onBackgroundMessage((payload) => {
  console.log("Background Message:", payload);

  self.registration.showNotification(payload.notification.title, {
    body: payload.notification.body,
  });
});