export type FieldName = "name" | "company" | "email" | "phone" | "message" | "captcha";
export type Values = Record<FieldName, string>;
export type Errors = Partial<Record<FieldName, string>>;

export const emptyValues: Values = { name: "", company: "", email: "", phone: "", message: "", captcha: "" };

// Reihenfolge im Formular, damit der Fokus beim ersten Fehler landet
export const fieldOrder: FieldName[] = ["name", "company", "email", "phone", "message", "captcha"];
