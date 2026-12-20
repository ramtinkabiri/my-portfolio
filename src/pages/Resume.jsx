import { getAllResumeData } from "../services/api.js";
import useAsync from "../hooks/useAsync.js";
import Status from "../components/Status.jsx";
import { fa, range } from "../utils/format.js";

export default function Resume() {
  const { data, loading, error } = useAsync(getAllResumeData);
  if (loading || error) return <div className="container"><Status loading={loading} error={error} /></div>;
  const { education, workExperience, skills } = data;

  return (
    <section className="container page">
      <h2 className="title">رزومه</h2>

      <h3 className="subtitle">سوابق تحصیلی</h3>
      <div className="timeline">
        {education.map((e) => (
          <article key={e.id} className="card entry">
            <div className="entry__head">
              <h4>{e.degree}</h4>
              <span className="entry__date">{range(e.startYear, e.endYear)}</span>
            </div>
            <p className="entry__org">{e.institution}</p>
            <ul>{e.details.map((d) => <li key={d}>{fa(d)}</li>)}</ul>
          </article>
        ))}
      </div>

      <h3 className="subtitle">سوابق کاری</h3>
      <div className="timeline">
        {workExperience.map((w) => (
          <article key={w.id} className="card entry">
            <div className="entry__head">
              <h4>{w.position}</h4>
              <span className="entry__date">{fa(w.startDate)} – {fa(w.endDate)}</span>
            </div>
            <p className="entry__org">{w.company} · {w.location}</p>
            <ul>{w.responsibilities.map((r) => <li key={r}>{r}</li>)}</ul>
          </article>
        ))}
      </div>

      <h3 className="subtitle">مهارت‌ها</h3>
      <div className="card">
        <p className="label">نرم‌افزار و فناوری</p>
        <ul className="chips">{skills.software.map((s) => <li key={s} className="chip">{s}</li>)}</ul>
        <p className="label">زبان</p>
        <ul className="chips">
          {skills.languages.map((l) => <li key={l.name} className="chip">{l.name} · {l.level}</li>)}
        </ul>
      </div>
    </section>
  );
}
