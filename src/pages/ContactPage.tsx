import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Mail, MapPin, Phone, Send } from "lucide-react";
import { contactSchema, type ContactValues } from "../schemas/contactSchemas";
import FormField from "../components/ui/FormField";
import { useToast } from "../context/ToastContext";
import { useLanguage } from "../context/LanguageContext";

export default function ContactPage() {
  const { t } = useLanguage();
  const { showToast } = useToast();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactValues>({
    resolver: zodResolver(contactSchema),
    mode: "onTouched",
    defaultValues: {
      name: "",
      email: "",
      subject: "",
      message: "",
    },
  });

  const onSubmit = async () => {
    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1000));
    showToast(t.contact.success, "success");
    reset();
  };

  const invalid = (key: keyof ContactValues) => (errors[key] ? true : undefined);
  const described = (key: keyof ContactValues, id: string) => (errors[key] ? `${id}-error` : undefined);

  return (
    <section className="animate-fade-up bg-linear-to-b from-primary-soft/60 to-background">
      <div className="mx-auto grid w-full max-w-7xl items-center gap-12 px-page py-8 lg:grid-cols-[1.05fr_1fr] lg:py-12">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">{t.contact.title}</h1>
          <p className="mt-2 text-muted">
            {t.contact.subtitle}
          </p>

          <div className="mt-8 space-y-6">
            <div className="surface-card flex items-start gap-4 p-5">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary-soft text-primary">
                <Mail size={20} />
              </span>
              <div>
                <p className="font-semibold">{t.contact.email}</p>
                <p className="mt-1 text-sm text-muted">{t.contact.emailValue}</p>
              </div>
            </div>

            <div className="surface-card flex items-start gap-4 p-5">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary-soft text-primary">
                <Phone size={20} />
              </span>
              <div>
                <p className="font-semibold">{t.contact.phone}</p>
                <p className="mt-1 text-sm text-muted">{t.contact.phoneValue}</p>
              </div>
            </div>

            <div className="surface-card flex items-start gap-4 p-5">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary-soft text-primary">
                <MapPin size={20} />
              </span>
              <div>
                <p className="font-semibold">{t.contact.location}</p>
                <p className="mt-1 text-sm text-muted">{t.contact.locationValue}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div className="surface-card p-6 shadow-lg">
          <form noValidate onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <FormField label={t.contact.nameLabel} htmlFor="contact-name" required error={errors.name?.message}>
              <input
                id="contact-name"
                className="form-control"
                placeholder={t.contact.namePlaceholder}
                aria-invalid={invalid("name")}
                aria-describedby={described("name", "contact-name")}
                {...register("name")}
              />
            </FormField>

            <FormField label={t.contact.emailLabel} htmlFor="contact-email" required error={errors.email?.message}>
              <input
                id="contact-email"
                type="email"
                className="form-control"
                placeholder={t.contact.emailPlaceholder}
                aria-invalid={invalid("email")}
                aria-describedby={described("email", "contact-email")}
                {...register("email")}
              />
            </FormField>

            <FormField label={t.contact.subjectLabel} htmlFor="contact-subject" required error={errors.subject?.message}>
              <input
                id="contact-subject"
                className="form-control"
                placeholder={t.contact.subjectPlaceholder}
                aria-invalid={invalid("subject")}
                aria-describedby={described("subject", "contact-subject")}
                {...register("subject")}
              />
            </FormField>

            <FormField label={t.contact.messageLabel} htmlFor="contact-message" required error={errors.message?.message}>
              <textarea
                id="contact-message"
                rows={5}
                className="form-control resize-none"
                placeholder={t.contact.messagePlaceholder}
                aria-invalid={invalid("message")}
                aria-describedby={described("message", "contact-message")}
                {...register("message")}
              />
            </FormField>

            <button type="submit" disabled={isSubmitting} className="btn-primary w-full">
              {isSubmitting ? (
                <>
                  <span className="inline-block h-4 w-4 animate-spin rounded-full border-2 border-primary-foreground border-t-transparent" />
                  {t.contact.sending}
                </>
              ) : (
                <>
                  {t.contact.sendButton} <Send size={16} />
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
