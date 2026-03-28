"use client";

import * as React from "react";
import { useForm, Controller } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Mail, Phone, Facebook, Instagram } from "lucide-react";
import { Section } from "@/components/common/Section";

const formSchema = z.object({
  name: z.string().min(2, "Name is too short"),
  email: z.string().email("Invalid email"),
  message: z.string().min(5, "Message is too short"),
});

type FormData = z.infer<typeof formSchema>;

export function ContactForm() {
  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: { name: "", email: "", message: "" },
  });

  const onSubmit = (data: FormData) => {
    console.log(data);
  };

  const inputClass =
    "w-full border border-gray-300 px-3 py-2 text-sm rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-blue-400 transition";

  return (
    <Section className="min-h-screen flex flex-col items-center px-6 py-12 bg-gray-50">
      <div className="w-full max-w-4xl">

        {/* ── CONTACT FORM ── */}
        <div className="bg-white border border-gray-200 rounded-xl p-8 mb-10 shadow-md hover:shadow-lg transition">
          <h2 className="font-semibold text-lg mb-6 border-b border-gray-200 pb-2">
            Contact Form
          </h2>

          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5 max-w-md">

            {/* Name */}
            <Controller
              name="name"
              control={form.control}
              render={({ field, fieldState }) => (
                <div>
                  <label className="block text-sm font-medium mb-1">Name</label>
                  <input {...field} className={inputClass} />
                  {fieldState.error && (
                    <p className="text-xs text-red-500 mt-1">{fieldState.error.message}</p>
                  )}
                </div>
              )}
            />

            {/* Email */}
            <Controller
              name="email"
              control={form.control}
              render={({ field, fieldState }) => (
                <div>
                  <label className="block text-sm font-medium mb-1">Email</label>
                  <input {...field} type="email" className={inputClass} />
                  {fieldState.error && (
                    <p className="text-xs text-red-500 mt-1">{fieldState.error.message}</p>
                  )}
                </div>
              )}
            />

            {/* Message */}
            <Controller
              name="message"
              control={form.control}
              render={({ field, fieldState }) => (
                <div>
                  <label className="block text-sm font-medium mb-1">Message</label>
                  <textarea {...field} rows={5} className={inputClass} />
                  {fieldState.error && (
                    <p className="text-xs text-red-500 mt-1">{fieldState.error.message}</p>
                  )}
                </div>
              )}
            />

            <button
              type="submit"
              className="w-full bg-blue-500 text-white font-medium py-2 rounded-lg hover:bg-blue-600 transition"
            >
              Submit
            </button>
          </form>
        </div>

        {/* ── CONTACT INFO ── */}
        <div className="bg-white border border-gray-200 rounded-xl p-8 mb-10 shadow-md hover:shadow-lg transition">
          <h2 className="font-semibold text-lg mb-6 border-b border-gray-200 pb-2">
            Contact Info
          </h2>

          <div className="space-y-4 text-sm text-gray-700">
            <div className="flex items-center gap-3">
              <Mail size={18} className="text-blue-500" />
              <span>bernjustin06@gmail.com</span>
            </div>

            <div className="flex items-center gap-3">
              <Phone size={18} className="text-green-500" />
              <span>0962 227 0393</span>
            </div>

            <div className="flex items-center gap-3">
              <Facebook size={18} className="text-blue-600" />
              <span>BJ Tajanlangit</span>
            </div>

            <div className="flex items-center gap-3">
              <Instagram size={18} className="text-pink-500" />
              <span>@bernjustin_06</span>
            </div>
          </div>
        </div>

        {/* ── FOOTER ── */}
        <div className="border-t border-gray-200 pt-4 flex justify-between text-xs text-gray-500">
          <p>Social Links</p>
          <p>© 2026</p>
        </div>

      </div>
    </Section>
  );
}