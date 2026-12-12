import { useEffect, useRef, useState, type FormEvent } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  Github,
  Linkedin,
  Mail,
  ArrowUpRight,
  Clock,
  Send,
  Loader2,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";
import {
  GITHUB_PROFILE_URL,
  GITHUB_USERNAME,
  LINKEDIN_PROFILE_URL,
  CONTACT_EMAIL,
} from "../data/projects";

gsap.registerPlugin(ScrollTrigger);

const CONTACT_ENDPOINT =
  (import.meta.env.VITE_CONTACT_ENDPOINT as string | undefined)?.trim() ?? "";

interface FormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}

type FormErrors = Partial<Record<keyof FormValues, string>>;

interface SubmitFeedback {
  type: "success" | "error";
  text: string;
}

const initialValues: FormValues = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validateField(field: keyof FormValues, value: string): string | undefined {
  const trimmed = value.trim();

  switch (field) {
    case "name":
      if (!trimmed) return "Please enter your full name.";
      if (trimmed.length < 2) return "Full name must be at least 2 characters.";
      return undefined;
    case "email":
      if (!trimmed) return "Please enter your email address.";
      if (!EMAIL_PATTERN.test(trimmed)) {
        return "Please enter a valid email address.";
      }
      return undefined;
    case "subject":
      if (!trimmed) return "Please enter a subject.";
      if (trimmed.length < 3) return "Subject must be at least 3 characters.";
      return undefined;
    case "message":
      if (!trimmed) return "Please enter a message.";
      if (trimmed.length < 10) {
        return "Message must be at least 10 characters.";
      }
      return undefined;
  }
}

function validateForm(values: FormValues): FormErrors {
  const errors: FormErrors = {};
  (Object.keys(values) as Array<keyof FormValues>).forEach((field) => {
    const error = validateField(field, values[field]);
    if (error) errors[field] = error;
  });
  return errors;
}

export default function Contact() {
  const sectionRef = useRef<HTMLElement>(null);
  const isSubmittingRef = useRef(false);
  const [values, setValues] = useState<FormValues>(initialValues);
  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<Partial<Record<keyof FormValues, boolean>>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<SubmitFeedback | null>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from(".contact-heading", {
        y: 40,
        opacity: 0,
        duration: 0.9,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          once: true,
        },
      });

      gsap.from(".contact-form-card, .contact-card", {
        y: 35,
        opacity: 0,
        duration: 0.75,
        stagger: 0.12,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: ".contact-layout",
          start: "top 84%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleChange = (field: keyof FormValues, nextValue: string) => {
    setValues((prev) => ({ ...prev, [field]: nextValue }));
    if (feedback) setFeedback(null);

    if (touched[field]) {
      setErrors((prev) => ({
        ...prev,
        [field]: validateField(field, nextValue),
      }));
    }
  };

  const handleBlur = (field: keyof FormValues) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    setErrors((prev) => ({
      ...prev,
      [field]: validateField(field, values[field]),
    }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isSubmitting || isSubmittingRef.current) return;

    const nextErrors = validateForm(values);
    setTouched({ name: true, email: true, subject: true, message: true });
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setFeedback({
        type: "error",
        text: "Please fix the highlighted fields before sending.",
      });
      return;
    }

    if (!CONTACT_ENDPOINT) {
      setFeedback({
        type: "error",
        text: "Contact form delivery is not configured yet. Set VITE_CONTACT_ENDPOINT to enable live submissions, or reach out via email.",
      });
      return;
    }

    isSubmittingRef.current = true;
    setIsSubmitting(true);
    setFeedback(null);

    try {
      const response = await fetch(CONTACT_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: values.name.trim(),
          email: values.email.trim(),
          subject: values.subject.trim(),
          message: values.message.trim(),
        }),
      });

      const payload = (await response.json().catch(() => null)) as {
        ok?: boolean;
        success?: boolean;
        error?: string;
        errors?: Array<{ message?: string }>;
      } | null;

      const hasPayloadErrors = Boolean(payload?.errors?.length);
      const isConfirmed =
        response.ok &&
        Boolean(payload) &&
        (payload?.ok === true || payload?.success === true) &&
        !hasPayloadErrors;

      if (!isConfirmed) {
        const apiErrorMessage =
          payload?.errors
            ?.map((item) => item.message?.trim())
            .filter(Boolean)
            .join(" ") || payload?.error?.trim();

        setFeedback({
          type: "error",
          text:
            apiErrorMessage ||
            `Unable to send your message (status ${response.status}). Please try again or email directly.`,
        });
        return;
      }

      setValues(initialValues);
      setTouched({});
      setErrors({});
      setFeedback({
        type: "success",
        text: "Your message has been sent successfully. Thank you for reaching out!",
      });
    } catch {
      setFeedback({
        type: "error",
        text: "Network error while sending your message. Please check your connection and try again.",
      });
    } finally {
      isSubmittingRef.current = false;
      setIsSubmitting(false);
    }
  };

  return (
    <section className="contact-section" id="contact" ref={sectionRef}>
      <div className="contact-container">
        <div className="contact-heading">
          <span className="section-label">04 — CONTACT</span>

          <h2>
            Let's <span>Connect.</span>
          </h2>

          <p>
            Open to software engineering opportunities, AI/ML collaborations,
            and building impactful digital products together.
          </p>
        </div>

        <div className="contact-layout">
          <form
            className="contact-form-card"
            onSubmit={handleSubmit}
            noValidate
            aria-label="Send a message"
          >
            <div className="contact-form-header">
              <span className="card-label">SEND A MESSAGE</span>
              <h3>Start a conversation.</h3>
            </div>

            <div className="contact-form-row">
              <div className="form-field">
                <label htmlFor="contact-name">Full Name</label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  placeholder="Your full name"
                  value={values.name}
                  disabled={isSubmitting}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? "contact-name-error" : undefined}
                  className={errors.name ? "is-invalid" : undefined}
                  onChange={(e) => handleChange("name", e.target.value)}
                  onBlur={() => handleBlur("name")}
                />
                {errors.name && (
                  <span id="contact-name-error" className="field-error" role="alert">
                    {errors.name}
                  </span>
                )}
              </div>

              <div className="form-field">
                <label htmlFor="contact-email">Email Address</label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  value={values.email}
                  disabled={isSubmitting}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? "contact-email-error" : undefined}
                  className={errors.email ? "is-invalid" : undefined}
                  onChange={(e) => handleChange("email", e.target.value)}
                  onBlur={() => handleBlur("email")}
                />
                {errors.email && (
                  <span id="contact-email-error" className="field-error" role="alert">
                    {errors.email}
                  </span>
                )}
              </div>
            </div>

            <div className="form-field">
              <label htmlFor="contact-subject">Subject</label>
              <input
                id="contact-subject"
                name="subject"
                type="text"
                placeholder="Project collaboration, opportunity, or inquiry"
                value={values.subject}
                disabled={isSubmitting}
                aria-invalid={Boolean(errors.subject)}
                aria-describedby={
                  errors.subject ? "contact-subject-error" : undefined
                }
                className={errors.subject ? "is-invalid" : undefined}
                onChange={(e) => handleChange("subject", e.target.value)}
                onBlur={() => handleBlur("subject")}
              />
              {errors.subject && (
                <span id="contact-subject-error" className="field-error" role="alert">
                  {errors.subject}
                </span>
              )}
            </div>

            <div className="form-field">
              <label htmlFor="contact-message">Message</label>
              <textarea
                id="contact-message"
                name="message"
                rows={5}
                placeholder="Write your message here..."
                value={values.message}
                disabled={isSubmitting}
                aria-invalid={Boolean(errors.message)}
                aria-describedby={
                  errors.message ? "contact-message-error" : undefined
                }
                className={errors.message ? "is-invalid" : undefined}
                onChange={(e) => handleChange("message", e.target.value)}
                onBlur={() => handleBlur("message")}
              />
              {errors.message && (
                <span id="contact-message-error" className="field-error" role="alert">
                  {errors.message}
                </span>
              )}
            </div>

            {feedback && (
              <div
                className={`form-feedback ${
                  feedback.type === "success" ? "is-success" : "is-error"
                }`}
                role="status"
                aria-live="polite"
              >
                {feedback.type === "success" ? (
                  <CheckCircle2 size={17} aria-hidden="true" />
                ) : (
                  <AlertCircle size={17} aria-hidden="true" />
                )}
                <span>{feedback.text}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="primary-btn contact-submit-btn"
            >
              {isSubmitting ? (
                <>
                  <Loader2 size={17} className="spin-icon" aria-hidden="true" />
                  <span>Sending Message...</span>
                </>
              ) : (
                <>
                  <Send size={16} aria-hidden="true" />
                  <span>Send Message</span>
                </>
              )}
            </button>
          </form>

          <div className="contact-cards">
            <div className="contact-card">
              <div className="contact-card-icon">
                <Github size={22} aria-hidden="true" />
              </div>

              <span className="card-label">GITHUB</span>
              <h3>@{GITHUB_USERNAME}</h3>
              <p>
                Explore my repositories, source code, and active software
                projects.
              </p>

              <a
                href={GITHUB_PROFILE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-action-btn is-primary"
              >
                <Github size={16} aria-hidden="true" />
                <span>Visit GitHub Profile</span>
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </div>

            <div className="contact-card">
              <div className="contact-card-icon">
                <Linkedin size={22} aria-hidden="true" />
              </div>

              <span className="card-label">LINKEDIN</span>
              <h3>Professional Network</h3>
              <p>
                Connect with me for internships, engineering roles, and
                collaborations.
              </p>

              {LINKEDIN_PROFILE_URL ? (
                <a
                  href={LINKEDIN_PROFILE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-action-btn"
                >
                  <Linkedin size={16} aria-hidden="true" />
                  <span>Connect on LinkedIn</span>
                  <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              ) : (
                <button
                  type="button"
                  disabled
                  className="contact-action-btn is-placeholder"
                  title="LinkedIn URL placeholder — ready for your profile link"
                >
                  <Linkedin size={16} aria-hidden="true" />
                  <span>LinkedIn (Add Profile URL)</span>
                  <Clock size={15} aria-hidden="true" />
                </button>
              )}
            </div>

            <div className="contact-card">
              <div className="contact-card-icon">
                <Mail size={22} aria-hidden="true" />
              </div>

              <span className="card-label">EMAIL</span>
              <h3>Direct Message</h3>
              <p>
                Reach out directly for project inquiries, ideas, or engineering
                discussions.
              </p>

              {CONTACT_EMAIL ? (
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="contact-action-btn"
                >
                  <Mail size={16} aria-hidden="true" />
                  <span>{CONTACT_EMAIL}</span>
                  <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              ) : (
                <button
                  type="button"
                  disabled
                  className="contact-action-btn is-placeholder"
                  title="Email address placeholder — ready for your email"
                >
                  <Mail size={16} aria-hidden="true" />
                  <span>Email (Add Address)</span>
                  <Clock size={15} aria-hidden="true" />
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
