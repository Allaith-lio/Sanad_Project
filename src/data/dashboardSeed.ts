import type { Medicine } from "../types";
import { addDays } from "../utils/expiry";

/** Sample inventory for the MVP demo (Latakia countryside). Replaced by the API later. */
export function createSeedMedicines(): Medicine[] {
  const med = (
    id: string,
    name: string,
    batch: string,
    quantity: number,
    unit: Medicine["unit"],
    expiryInDays: number,
    minThreshold: number,
  ): Medicine => ({
    id,
    name,
    batch,
    quantity,
    unit,
    expiry: addDays(expiryInDays),
    minThreshold,
    listed: false,
  });

  return [
    med("m1", "Amoxicillin 500mg Caps", "BX-9921", 42, "Boxes", 240, 10),
    med("m2", "Metformin 850mg Tabs", "MT-4019", 18, "Boxes", 48, 8),
    med("m3", "Insulin Glargine 100U/ml", "IN-1102", 2, "Pens", 120, 6),
    med("m4", "Salbutamol Inhaler 100mcg", "SB-7731", 3, "Units", 150, 5),
    med("m5", "Azithromycin 250mg", "AZ-5501", 30, "Boxes", 300, 5),
    med("m6", "Ciprofloxacin 500mg", "CP-2089", 12, "Boxes", 19, 5),
    med("m7", "Paracetamol Infusion 10mg/ml", "PR-0041", 6, "Vials", -20, 4),
  ];
}

