const FA = "۰۱۲۳۴۵۶۷۸۹";
export const fa = (v) => String(v).replace(/\d/g, (d) => FA[d]);
export const range = (a, b) => `${fa(a)} – ${fa(b)}`;
