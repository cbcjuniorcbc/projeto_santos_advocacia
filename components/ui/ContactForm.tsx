"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

const AREAS = [
  "Direito Trabalhista",
  "Direito Cível",
  "Direito Previdenciário",
  "Direito da Família",
  "Assessoria Jurídica Empresarial",
  "Outros Assuntos",
];

interface FormData {
  name: string;
  phone: string;
  area: string;
  message: string;
}

export function ContactForm() {
  const [form, setForm] = useState<FormData>({ name: "", phone: "", area: "", message: "" });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          access_key: process.env.NEXT_PUBLIC_WEB3FORMS_KEY ?? "",
          subject: `Novo contato via site — ${form.area || "Área não informada"}`,
          from_name: form.name,
          name: form.name,
          phone: form.phone,
          area: form.area,
          message: form.message,
          botcheck: "",
        }),
      });
      if (res.ok) {
        setStatus("success");
        setForm({ name: "", phone: "", area: "", message: "" });
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  const inputClass =
    "w-full bg-zinc-200 dark:bg-zinc-900 border border-zinc-300 dark:border-zinc-700 rounded px-4 py-3 text-zinc-900 dark:text-zinc-50 placeholder-zinc-500 text-sm focus:outline-none focus:border-gold transition-colors";

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      <input type="hidden" name="access_key" value={process.env.NEXT_PUBLIC_WEB3FORMS_KEY ?? ""} />
      <input type="checkbox" name="botcheck" className="hidden" aria-hidden="true" />

      <div>
        <label htmlFor="name" className="block text-xs text-zinc-600 dark:text-zinc-500 mb-1 uppercase tracking-wider">
          Nome completo *
        </label>
        <input
          id="name"
          name="name"
          type="text"
          required
          value={form.name}
          onChange={handleChange}
          placeholder="Seu nome"
          className={inputClass}
        />
      </div>

      <div>
        <label htmlFor="phone" className="block text-xs text-zinc-500 mb-1 uppercase tracking-wider">
          Telefone *
        </label>
        <input
          id="phone"
          name="phone"
          type="tel"
          required
          value={form.phone}
          onChange={handleChange}
          placeholder="(11) 99999-9999"
          className={inputClass}
        />
      </div>

      <div>
        <label htmlFor="area" className="block text-xs text-zinc-500 mb-1 uppercase tracking-wider">
          Área de interesse
        </label>
        <select
          id="area"
          name="area"
          value={form.area}
          onChange={handleChange}
          className={cn(inputClass, "cursor-pointer")}
        >
          <option value="">Selecione uma área</option>
          {AREAS.map((a) => (
            <option key={a} value={a}>
              {a}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label
          htmlFor="message"
          className="block text-xs text-zinc-500 mb-1 uppercase tracking-wider"
        >
          Mensagem
        </label>
        <textarea
          id="message"
          name="message"
          rows={4}
          value={form.message}
          onChange={handleChange}
          placeholder="Descreva brevemente sua situação..."
          className={cn(inputClass, "resize-none")}
        />
      </div>

      <button
        type="submit"
        disabled={status === "loading"}
        className="w-full py-3 bg-gold hover:bg-gold-hover text-zinc-950 font-medium text-sm rounded transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {status === "loading" ? "Enviando..." : "Enviar Mensagem"}
      </button>

      {status === "success" && (
        <p className="text-sm text-emerald-400 text-center">
          Mensagem enviada com sucesso! Entraremos em contato em breve.
        </p>
      )}
      {status === "error" && (
        <p className="text-sm text-red-400 text-center">
          Erro ao enviar. Tente pelo WhatsApp ou ligue para nós.
        </p>
      )}
    </form>
  );
}
