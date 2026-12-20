import { getPersonalInfo } from "../services/api.js";
import useAsync from "../hooks/useAsync.js";
import Status from "../components/Status.jsx";

export default function Contact() {
  const { data: p, loading, error } = useAsync(getPersonalInfo);
  if (loading || error) return <div className="container"><Status loading={loading} error={error} /></div>;

  const rows = [
    { label: "ایمیل", value: p.email, href: `mailto:${p.email}`, ltr: true },
    { label: "تلفن همراه", value: p.phone, href: `tel:${p.phone}`, ltr: true },
    { label: "گیت‌هاب", value: p.github.replace("https://", ""), href: p.github, ltr: true },
    { label: "نشانی", value: p.location },
  ];

  return (
    <section className="container page page--narrow">
      <h2 className="title">تماس با من</h2>
      <div className="card">
        {rows.map((r) => (
          <div key={r.label} className="contact-row">
            <span className="label">{r.label}</span>
            {r.href ? (
              <a href={r.href} target="_blank" rel="noreferrer" dir={r.ltr ? "ltr" : undefined}>{r.value}</a>
            ) : (
              <span>{r.value}</span>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
