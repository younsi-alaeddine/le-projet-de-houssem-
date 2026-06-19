"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { motion } from "framer-motion";
import { contactSchema, type ContactInput } from "@/lib/validations";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { MagneticButton } from "@/components/animations/magnetic-button";
import { CinematicButton } from "@/components/ui/cinematic-button";

const fieldVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.08, duration: 0.5, ease: [0.22, 1, 0.36, 1] as const },
  }),
};

export function ContactForm() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactInput>({
    resolver: zodResolver(contactSchema),
  });

  async function onSubmit(data: ContactInput) {
    const res = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });

    if (!res.ok) {
      const err = await res.json();
      toast.error(err.error ?? "Failed to send message");
      return;
    }

    toast.success("Message sent successfully!");
    reset();
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <div className="grid gap-6 md:grid-cols-2">
        {[
          { id: "name", label: "Name", type: "text" },
          { id: "email", label: "Email", type: "email" },
        ].map((field, i) => (
          <motion.div
            key={field.id}
            custom={i}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fieldVariants}
            className="space-y-2"
          >
            <Label htmlFor={field.id}>{field.label}</Label>
            <Input
              id={field.id}
              type={field.type}
              {...register(field.id as keyof ContactInput)}
              className="bg-surface-container border-white/10 transition-all duration-300 focus:border-gold/50 focus:shadow-[0_0_20px_rgba(212,175,55,0.1)]"
            />
            {errors[field.id as keyof ContactInput] && (
              <p className="text-sm text-destructive">
                {errors[field.id as keyof ContactInput]?.message}
              </p>
            )}
          </motion.div>
        ))}
      </div>

      {[
        { id: "phone", label: "Phone (optional)", type: "text" },
        { id: "subject", label: "Subject", type: "text" },
      ].map((field, i) => (
        <motion.div
          key={field.id}
          custom={i + 2}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fieldVariants}
          className="space-y-2"
        >
          <Label htmlFor={field.id}>{field.label}</Label>
          <Input
            id={field.id}
            {...register(field.id as keyof ContactInput)}
            className="bg-surface-container border-white/10 transition-all duration-300 focus:border-gold/50 focus:shadow-[0_0_20px_rgba(212,175,55,0.1)]"
          />
        </motion.div>
      ))}

      <motion.div
        custom={4}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fieldVariants}
        className="space-y-2"
      >
        <Label htmlFor="message">Message</Label>
        <Textarea
          id="message"
          rows={5}
          {...register("message")}
          className="bg-surface-container border-white/10 transition-all duration-300 focus:border-gold/50 focus:shadow-[0_0_20px_rgba(212,175,55,0.1)]"
        />
        {errors.message && (
          <p className="text-sm text-destructive">{errors.message.message}</p>
        )}
      </motion.div>

      <motion.div
        custom={5}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fieldVariants}
      >
        <MagneticButton>
          <CinematicButton type="submit" disabled={isSubmitting}>
            {isSubmitting ? "Sending..." : "Send Message"}
          </CinematicButton>
        </MagneticButton>
      </motion.div>
    </form>
  );
}
