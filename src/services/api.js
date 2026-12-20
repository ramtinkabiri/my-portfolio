
const BASE_URL = "http://localhost:3000";

// تابع عمومی برای ارسال درخواست به سرور
const request = async (endpoint, options) => {
  try {
    const response = await fetch(`${BASE_URL}/${endpoint}`, options);

    if (!response.ok) {
      throw new Error(`HTTP Error: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error("API Error:", error);
    throw error;
  }
};

// دریافت اطلاعات شخصی
export const getPersonalInfo = () => {
  return request("personalInfo");
};

// به‌روزرسانی اطلاعات شخصی (مثلاً ذخیره‌ی عکس پروفایل)
export const updatePersonalInfo = (changes) => {
  return request("personalInfo", {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(changes),
  });
};

// دریافت سوابق تحصیلی
export const getEducation = () => {
  return request("education");
};

// دریافت سوابق کاری
export const getWorkExperience = () => {
  return request("workExperience");
};

// دریافت مهارت‌ها
export const getSkills = () => {
  return request("skills");
};

// دریافت تمام اطلاعات رزومه
export const getAllResumeData = async () => {
  const [
    personalInfo,
    education,
    workExperience,
    skills
  ] = await Promise.all([
    getPersonalInfo(),
    getEducation(),
    getWorkExperience(),
    getSkills()
  ]);

  return {
    personalInfo,
    education,
    workExperience,
    skills
  };
};
