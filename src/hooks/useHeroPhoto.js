import { useState } from "react";
import { updatePersonalInfo } from "../services/api.js";

const MAX_FILE_SIZE = 10 * 1024 * 1024; // ۱۰ مگابایت
const MAX_DIMENSION = 800;

function readFile(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(new Error("خواندن فایل ممکن نشد."));
    reader.readAsDataURL(file);
  });
}

// تغییر اندازه و فشرده‌سازی عکس پیش از ارسال به سرور
function compressImage(dataUrl) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => {
      const width = img.naturalWidth || img.width;
      const height = img.naturalHeight || img.height;
      if (!width || !height) return resolve(dataUrl);

      const scale = Math.min(1, MAX_DIMENSION / Math.max(width, height));
      const canvas = document.createElement("canvas");
      canvas.width = Math.round(width * scale);
      canvas.height = Math.round(height * scale);
      canvas.getContext("2d").drawImage(img, 0, 0, canvas.width, canvas.height);
      resolve(canvas.toDataURL("image/webp", 0.85));
    };
    img.onerror = () => reject(new Error("فایل انتخاب‌شده یک تصویر معتبر نیست."));
    img.src = dataUrl;
  });
}

export default function useHeroPhoto(initialPhoto) {
  const [uploadedPhoto, setUploadedPhoto] = useState(null);

  const uploadPhoto = async (file) => {
    if (!file.type.startsWith("image/")) {
      throw new Error("فقط فایل تصویری (JPG، PNG، WebP و…) مجاز است.");
    }
    if (file.size > MAX_FILE_SIZE) {
      throw new Error("حجم عکس نباید بیشتر از ۱۰ مگابایت باشد.");
    }
    const dataUrl = await compressImage(await readFile(file));
    let updated;
    try {
      updated = await updatePersonalInfo({ avatar: dataUrl });
    } catch {
      throw new Error("ذخیره‌ی عکس روی سرور ممکن نشد. لطفاً از اجرای json-server روی پورت ۳۰۰۰ اطمینان حاصل کنید.");
    }
    setUploadedPhoto(updated?.avatar || dataUrl);
  };

  return { photo: uploadedPhoto ?? initialPhoto ?? null, uploadPhoto };
}