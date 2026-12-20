import { Link } from "react-router-dom";
import { getPersonalInfo } from "../services/api.js";
import useAsync from "../hooks/useAsync.js";
import Status from "../components/Status.jsx";
import heroImg from "../assets/hero.png";

export default function Home() {
  const { data, loading, error } = useAsync(getPersonalInfo);
  if (loading || error) return <div className="container"><Status loading={loading} error={error} /></div>;

  return (
    <section className="hero container">
      <div className="hero__text">
        <p className="eyebrow">پورتفولیوی حرفه‌ای</p>
        <h1>{data.fullName}</h1>
        <p className="hero__role">مهندس کامپیوتر · هوش مصنوعی و رباتیکز</p>
        <p className="hero__lead">
          دانش‌آموختهٔ کارشناسی ارشد دانشگاه تهران با تمرکز بر یادگیری ماشین، شبکه‌های عصبی و یادگیری عمیق.
        </p>
        <div className="hero__actions">
          <Link to="/resume" className="btn btn--primary">مشاهدهٔ رزومه</Link>
          <Link to="/contact" className="btn btn--ghost">تماس با من</Link>
        </div>
      </div>
      <div className="hero__frame">
        <img src={heroImg} alt={data.fullName} />
      </div>
    </section>
  );
}
