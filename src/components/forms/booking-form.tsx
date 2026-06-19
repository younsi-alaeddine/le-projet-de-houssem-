"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { bookingSchema, type BookingInput } from "@/lib/validations";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { CinematicButton } from "@/components/ui/cinematic-button";

interface Service {
  id: string;
  name: string;
  price: number;
}

export function BookingForm({ services }: { services: Service[] }) {
  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<BookingInput>({
    resolver: zodResolver(bookingSchema),
  });

  async function onSubmit(data: BookingInput) {
    const res = await fetch("/api/bookings", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });

    if (!res.ok) {
      const err = await res.json();
      toast.error(err.error ?? "Failed to submit booking");
      return;
    }

    toast.success("Booking request submitted! We'll contact you soon.");
    reset();
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <div className="grid gap-6 md:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="name">Full Name</Label>
          <Input id="name" {...register("name")} className="bg-surface-container border-white/10" />
          {errors.name && <p className="text-sm text-destructive">{errors.name.message}</p>}
        </div>
        <div className="space-y-2">
          <Label htmlFor="email">Email</Label>
          <Input id="email" type="email" {...register("email")} className="bg-surface-container border-white/10" />
          {errors.email && <p className="text-sm text-destructive">{errors.email.message}</p>}
        </div>
      </div>
      <div className="grid gap-6 md:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="phone">Phone</Label>
          <Input id="phone" {...register("phone")} className="bg-surface-container border-white/10" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="date">Preferred Date</Label>
          <Input id="date" type="date" {...register("date")} className="bg-surface-container border-white/10" />
          {errors.date && <p className="text-sm text-destructive">{errors.date.message}</p>}
        </div>
      </div>
      {services.length > 0 && (
        <div className="space-y-2">
          <Label>Service Package</Label>
          <Select onValueChange={(v) => setValue("serviceId", v)}>
            <SelectTrigger className="bg-surface-container border-white/10">
              <SelectValue placeholder="Select a package" />
            </SelectTrigger>
            <SelectContent>
              {services.map((s) => (
                <SelectItem key={s.id} value={s.id}>
                  {s.name} — {s.price} TND
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      )}
      <div className="space-y-2">
        <Label htmlFor="location">Location</Label>
        <Input id="location" {...register("location")} className="bg-surface-container border-white/10" />
      </div>
      <div className="space-y-2">
        <Label htmlFor="message">Additional Details</Label>
        <Textarea id="message" rows={4} {...register("message")} className="bg-surface-container border-white/10" />
      </div>
      <CinematicButton type="submit" disabled={isSubmitting} className="w-full md:w-auto">
        {isSubmitting ? "Submitting..." : "Request Booking"}
      </CinematicButton>
    </form>
  );
}
