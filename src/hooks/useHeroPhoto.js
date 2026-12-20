import { useEffect, useState } from "react";

const STORAGE_KEY = "heroPhoto";
const MAX_FILE_SIZE = 10 * 1024 * 1024; // ۱۰ مگابایت
const MAX_DIMENSION = 800;

function loadPhoto() {
  try {
    return localStorage.getItem(STORAGE_KEY);
  } catch {
    // دسترسی به localStorage ممکن نیست
    return null;
  }
}

function readFile(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(new Error("خواندن فایل ممکن نشد."));
    reader.readAsDataURL(file);
  });
}

// تغییر اندازه و فشرده‌سازی عکس تا در localStorage جا شود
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

export default function useHeroPhoto() {
  const [photo, setPhoto] = useState(loadPhoto);

  useEffect(() => {
    try {
      if (photo) localStorage.setItem(STORAGE_KEY, photo);
      else localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ذخیره‌سازی در localStorage ممکن نیست
    }
  }, [photo]);

  const uploadPhoto = async (file) => {
    if (!file.type.startsWith("image/")) {
      throw new Error("فقط فایل تصویری (JPG، PNG، WebP و…) مجاز است.");
    }
    if (file.size > MAX_FILE_SIZE) {
      throw new Error("حجم عکس نباید بیشتر از ۱۰ مگابایت باشد.");
    }
    const dataUrl = await readFile(file);
    setPhoto(await compressImage(dataUrl));
  };

  return { photo, uploadPhoto };
}