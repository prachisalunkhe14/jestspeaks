// import { initializeApp } from "firebase/app";
// import { getAuth } from "firebase/auth";
// import { getDatabase, ref, set } from "firebase/database";

// const firebaseConfig = {
//   apiKey: "AIzaSyCoY2N2hc0fztdAEpu8TMGdNeJYq2HYEdU",
//   authDomain: "isl-bb68f.firebaseapp.com",
//   databaseURL: "https://isl-bb68f-default-rtdb.asia-southeast1.firebasedatabase.app",
//   projectId: "isl-bb68f",
//   storageBucket: "isl-bb68f.firebasestorage.app",
//   messagingSenderId: "171910699687",
//   appId: "1:171910699687:web:0cb5f0519f0a2357cc1982",
// };

// const app = initializeApp(firebaseConfig);

// export const auth = getAuth(app);
// export const db = getDatabase(app);


import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getDatabase } from "firebase/database";

const firebaseConfig = {
  apiKey: "AIzaSyCoY2N2hc0fztdAEpu8TMGdNeJYq2HYEdU",
  authDomain: "isl-bb68f.firebaseapp.com",
  databaseURL: "https://isl-bb68f-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "isl-bb68f",
  storageBucket: "isl-bb68f.appspot.com",
  messagingSenderId: "171910699687",
  appId: "1:171910699687:web:0cb5f0519f0a2357cc1982",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getDatabase(app);