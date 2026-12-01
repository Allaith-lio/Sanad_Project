import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2 } from "lucide-react";
import { medicineSchema, type MedicineValues } from "../../schemas/medicineSchemas";
import FormField from "../../components/ui/FormField";
import { useDashboard } from "../dashboard/DashboardContext";
import { apiErrorMessage } from "../../api/client";
import { useToast } from "../../context/ToastContext";

export default function MedicineForm({ onDone }: { onDone: () => void }) {
  const { addMedicine } = useDashboard();
  const { showToast } = useToast();
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<MedicineValues>({
    resolver: zodResolver(medicineSchema),
    mode: "onTouched",
    defaultValues: {
      name: "",
      scientificName: "",
      form: "",
      strength: "",
      manufacturer: "",
      quantity: "",
      expiry: "",
      minThreshold: "5",
    },
  });

  const onSubmit = async (v: MedicineValues) => {
    try {
      await addMedicine({
        name: v.name.trim(),
        scientificName: v.scientificName.trim(),
        form: v.form.trim(),
        strength: v.strength.trim(),
        manufacturer: v.manufacturer.trim(),
        quantity: Number(v.quantity),
        expiry: v.expiry,
        minThreshold: Number(v.minThreshold),
      });
      showToast("Medicine added successfully", "success");
      onDone();
    } catch (error) {
      const message = apiErrorMessage(error, "Could not add this medicine.");
      setError("name", { message });
    }
  };

  const invalid = (key: keyof MedicineValues) => (errors[key] ? true : undefined);
  const described = (key: keyof MedicineValues, id: string) => (errors[key] ? `${id}-error` : undefined);

  return (
    <form noValidate onSubmit={handleSubmit(onSubmit)} className="grid gap-4 sm:grid-cols-2">
      <p className="text-sm text-muted sm:col-span-2">
        Enter the medicine details to add it to your inventory. The medicine will be added to the shared catalog automatically if it does not already exist.
      </p>

      <FormField label="Medicine name" htmlFor="med-name" required error={errors.name?.message} className="sm:col-span-2">
        <input
          id="med-name"
          className="form-control"
          placeholder="Medicine brand / display name"
          aria-invalid={invalid("name")}
          aria-describedby={described("name", "med-name")}
          {...register("name")}
        />
      </FormField>

      {([
        ["scientificName", "Scientific name", "e.g. Amoxicillin trihydrate"],
        ["form", "Form", "e.g. capsule, tablet, syrup"],
        ["strength", "Strength", "e.g. 500 mg"],
        ["manufacturer", "Manufacturer", "Manufacturer name"],
      ] as const).map(([field, label, placeholder]) => (
        <FormField key={field} label={label} htmlFor={`med-${field}`} required error={errors[field]?.message}>
          <input
            id={`med-${field}`}
            className="form-control"
            placeholder={placeholder}
            aria-invalid={invalid(field)}
            aria-describedby={described(field, `med-${field}`)}
            {...register(field)}
          />
        </FormField>
      ))}

      <FormField label="Expiry date" htmlFor="med-expiry" required error={errors.expiry?.message}>
        <input
          id="med-expiry"
          type="date"
          className="form-control"
          aria-invalid={invalid("expiry")}
          aria-describedby={described("expiry", "med-expiry")}
          {...register("expiry")}
        />
      </FormField>

      <FormField label="Quantity" htmlFor="med-qty" required error={errors.quantity?.message}>
        <input
          id="med-qty"
          type="number"
          inputMode="numeric"
          min={1}
          className="form-control"
          placeholder="25"
          aria-invalid={invalid("quantity")}
          aria-describedby={described("quantity", "med-qty")}
          {...register("quantity")}
        />
      </FormField>

      <FormField label="Alert when stock is at or below" htmlFor="med-min" required error={errors.minThreshold?.message}>
        <input
          id="med-min"
          type="number"
          inputMode="numeric"
          min={0}
          className="form-control"
          aria-invalid={invalid("minThreshold")}
          aria-describedby={described("minThreshold", "med-min")}
          {...register("minThreshold")}
        />
      </FormField>

      <div className="flex justify-end gap-2 pt-2 sm:col-span-2">
        <button type="button" onClick={onDone} disabled={isSubmitting} className="btn-secondary disabled:opacity-50">
          Cancel
        </button>
        <button type="submit" disabled={isSubmitting} className="btn-primary disabled:opacity-70">
          {isSubmitting ? (
            <>
              <Loader2 size={16} className="animate-spin" /> Saving...
            </>
          ) : (
            "Save medicine"
          )}
        </button>
      </div>
    </form>
  );
}
