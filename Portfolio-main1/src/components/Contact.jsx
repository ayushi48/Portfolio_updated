import { useState } from "react";
import emailjs from "@emailjs/browser";
import { Send } from "lucide-react";

import { EarthCanvas } from "./canvas";
import { SectionWrapper } from "../hoc";
import { GlassCard, Reveal, SectionHeading, SocialLinks } from "./ui";

const EMPTY_FORM = { name: "", email: "", message: "" };

const FIELDS = [
  { name: "name", label: "Your name", type: "text", placeholder: "What's your name?", autoComplete: "name" },
  { name: "email", label: "Your email", type: "email", placeholder: "you@example.com", autoComplete: "email" },
];

const Contact = () => {
  const [form, setForm] = useState(EMPTY_FORM);
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error

  const handleChange = ({ target: { name, value } }) => {
    setForm((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("sending");
    try {
      await emailjs.send(
        import.meta.env.VITE_APP_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_APP_EMAILJS_TEMPLATE_ID,
        { ...form, title: "New Contact Message" },
        import.meta.env.VITE_APP_EMAILJS_PUBLIC_KEY
      );
      setStatus("sent");
      setForm(EMPTY_FORM);
    } catch (error) {
      console.error(error);
      setStatus("error");
    }
  };

  return (
    <>
    <SectionHeading eyebrow="Get in touch" title="Contact" />
    <div className="mt-8 grid grid-cols-1 items-stretch gap-8 lg:grid-cols-2">
      <Reveal>
        <GlassCard className="p-6 sm:p-8">
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {FIELDS.map(({ name, label, ...input }) => (
                <label key={name} className="flex min-w-0 flex-col gap-2 text-[14px] font-medium text-white">
                  {label}
                  <input {...input} name={name} value={form[name]} onChange={handleChange} required className="field" />
                </label>
              ))}
            </div>

            <label className="flex flex-col gap-2 text-[14px] font-medium text-white">
              Your message
              <textarea
                rows={4}
                name="message"
                value={form.message}
                onChange={handleChange}
                placeholder="What would you like to say?"
                required
                className="field resize-y"
              />
            </label>

            <div className="flex flex-wrap items-center justify-between gap-3">
              <button type="submit" disabled={status === "sending"} className="btn-primary">
                {status === "sending" ? "Sending..." : "Send message"} <Send size={16} aria-hidden="true" />
              </button>
              <SocialLinks />
            </div>

            <p role="status" className="min-h-[22px] text-[14px]">
              {status === "sent" && <span className="text-green-300">Thank you! I'll get back to you as soon as possible.</span>}
              {status === "error" && <span className="text-pink-300">Something went wrong. Please try again or email me directly.</span>}
            </p>
          </form>
        </GlassCard>
      </Reveal>

      <Reveal delay={0.15} className="h-[350px] md:h-[500px] lg:h-auto">
        <EarthCanvas />
      </Reveal>
    </div>
    </>
  );
};

export default SectionWrapper(Contact, "contact");
