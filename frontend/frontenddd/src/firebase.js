import { initializeApp } from "firebase/app";

import {
  getMessaging,
  getToken,
  onMessage,
} from "firebase/messaging";

// Firebase Config
const firebaseConfig = {
  apiKey: "AIzaSyDV2PyLqqd88Y5Qgg72L0VobM_c2Yv8KG4",
  authDomain: "todo-notification-app.firebaseapp.com",
  projectId: "todo-notification-app",
  storageBucket: "todo-notification-app.firebasestorage.app",
  messagingSenderId: "412609160598",
  appId: "1:412609160598:web:c37692651869ce0d7829b7",
  measurementId: "G-TWLQLNMGP8",
};

const app = initializeApp(firebaseConfig);

export const messaging = getMessaging(app);

// GENERATE TOKEN
export const generateToken = async () => {
  try {
    const permission = await Notification.requestPermission();

    if (permission === "granted") {
      const token = await getToken(messaging, {
        vapidKey:
          "BG_9zsptAFhEx7TjaXX_iwy2n0IVpzt-NaPmOfcddsKmwkyj8dxIVWPMiU-tOIzksO7tt-gQH3n76nepKXcaj9U",
      });

      console.log("FCM Token:", token);

      return token;
    } else {
      console.log("Notification permission denied");
    }
  } catch (error) {
    console.log(error);
  }
};

// FOREGROUND NOTIFICATION
onMessage(messaging, (payload) => {
  console.log("Foreground Message:", payload);

  new Notification(payload.notification.title, {
    body: payload.notification.body,
  });
});