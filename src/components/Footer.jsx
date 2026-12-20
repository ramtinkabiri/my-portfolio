import { fa } from "../utils/format.js";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <span>© {fa(new Date().toLocaleDateString("fa-IR-u-nu-latn", { year: "numeric" }))} رامتین کبیری</span>
        <span>تمامی حقوق محفوظ است</span>
      </div>
    </footer>
  );
}
