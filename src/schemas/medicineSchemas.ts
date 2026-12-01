import { z } from "zod";
const REQUIRED = "This field is required.";

const wholeNumber = (min: number, max = 100_000) =>
  z
    .string()
    .trim()
    .min(1, REQUIRED)
    .regex(/^\d+$/, "Enter a whole number.")
    .refine((v) => Number(v) >= min && Number(v) <= max, `Enter a number between ${min} and ${max}.`);

const medicineName = z
  .string()
  .trim()
  .min(1, REQUIRED)
  .min(2, "Name must be at least 2 characters.")
  .max(120, "Name must be 120 characters or fewer.");

const medicineTextField = (label: string, minLen = 2, maxLen = 160) =>
  z
    .string()
    .trim()
    .min(1, REQUIRED)
    .min(minLen, `${label} must be at least ${minLen} characters.`)
    .max(maxLen, `${label} must be ${maxLen} characters or fewer.`);

const isRealDate = (v: string) => {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(v);
  if (!m) return false;
  const [y, mo, d] = [Number(m[1]), Number(m[2]), Number(m[3])];
  const date = new Date(y, mo - 1, d);
  return y >= 2000 && date.getFullYear() === y && date.getMonth() === mo - 1 && date.getDate() === d;
};

export const medicineSchema = z.object({
  name: medicineName,
  scientificName: medicineTextField("Scientific name", 2, 160),
  form: medicineTextField("Form", 2, 80),
  strength: medicineTextField("Strength", 1, 80),
  manufacturer: medicineTextField("Manufacturer", 2, 120),
  quantity: wholeNumber(1),
  expiry: z.string().min(1, REQUIRED).refine(isRealDate, "Pick a valid expiry date."),
  minThreshold: wholeNumber(0),
});

export type MedicineValues = z.infer<typeof medicineSchema>;
