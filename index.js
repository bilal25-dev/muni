import admin from "firebase-admin";
import { readFileSync } from "fs";
// تحميل ملف مفتاح الخدمة
const serviceAccount = JSON.parse(
  readFileSync("serviceAccountKey.json", "utf8")
);
// تهيئة Firebase Admin
admin.initializeApp({
  credential: admin.credential.cert(serviceAccount)
});
// Firestore
const db = admin.firestore();
console.log("✅ تم الاتصال بفايربايز بنجاح");
