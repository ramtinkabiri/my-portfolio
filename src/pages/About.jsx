import { getAllResumeData } from "../services/api.js";
import useAsync from "../hooks/useAsync.js";
import Status from "../components/Status.jsx";
import { fa } from "../utils/format.js";

export default function About() {
  const { data, loading, error } = useAsync(getAllResumeData);
  if (loading || error) return <div className="container"><Status loading={loading} error={error} /></div>;
  const { personalInfo: p, education, skills } = data;
  const last = education[education.length - 1];

  return (
    <section className="container page">
      <h2 className="title">درباره من</h2>
      <div className="card prose">
        <p>
          من {p.fullName}، متولد {fa(p.birthYear)} و ساکن {p.location} هستم. در دانشگاه آزاد (واحد تهران مرکز)
          کارشناسی مهندسی کامپیوتر را به پایان رساندم و در {last.institution} در مقطع
          کارشناسی ارشد، {last.details[0]} ادامه تحصیل دادم.
        </p>
        <p>
          علاقهٔ اصلی من حل مسائل پیچیده با تکیه بر داده و الگوریتم است. در کنار تخصص فنی، صبر،
          دقت و کار تیمی را از ارکان یک همکاری حرفه‌ای می‌دانم.
        </p>
      </div>
      <h3 className="subtitle">شایستگی‌های فردی</h3>
      <ul className="chips">
        {skills.other.map((s) => <li key={s} className="chip">{s}</li>)}
      </ul>
    </section>
  );
}
