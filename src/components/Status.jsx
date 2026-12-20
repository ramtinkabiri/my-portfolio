export default function Status({ loading, error }) {
  if (loading) return <p className="status">در حال بارگذاری اطلاعات…</p>;
  if (error)
    return (
      <p className="status status--error">
        دریافت اطلاعات ممکن نشد. لطفاً از اجرای json-server روی پورت ۳۰۰۰ اطمینان حاصل کنید.
      </p>
    );
  return null;
}
