"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { contactQuerySchema, type ContactQueryInput } from "@/lib/validations/query";
import { postJSON } from "@/lib/fetchers";
import { FormField, Input, Textarea } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { Mail, Send } from "@/components/icons";

export function ContactForm() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactQueryInput>({
    resolver: zodResolver(contactQuerySchema),
  });

  async function onSubmit(values: ContactQueryInput) {
    try {
      await postJSON("/api/queries", values);
      toast.success("Message sent — we'll get back to you shortly.");
      reset();
    } catch {
      toast.error("Couldn't send your message. Please try again in a moment.");
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <FormField label="Full Name" htmlFor="name" error={errors.name?.message}>
          <Input id="name" placeholder="Ayesha Khan" {...register("name")} />
        </FormField>
        <FormField label="Email Address" htmlFor="email" error={errors.email?.message}>
          <Input id="email" type="email" placeholder="you@example.com" {...register("email")} />
        </FormField>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <FormField label="Phone (optional)" htmlFor="phone" error={errors.phone?.message}>
          <Input id="phone" type="tel" placeholder="+92 300 1234567" {...register("phone")} />
        </FormField>
        <FormField label="Subject (optional)" htmlFor="subject" error={errors.subject?.message}>
          <Input id="subject" placeholder="Question about ear pain" {...register("subject")} />
        </FormField>
      </div>
      <FormField label="Message" htmlFor="message" error={errors.message?.message}>
        <Textarea
          id="message"
          rows={5}
          placeholder="Tell us a bit about your concern..."
          {...register("message")}
        />
      </FormField>
      <Button type="submit" variant="accent" size="lg" loading={isSubmitting} className="w-full sm:w-auto">
        <Mail className="size-4" />
        Send Message
        <Send className="size-4" />
      </Button>
    </form>
  );
}
