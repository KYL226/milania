"use client";

import { useMemo, useState } from "react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { cn } from "@/components/ui/cn";

type FormState = {
  name: string;
  phone: string;
  date: string;
  time: string;
  guests: string;
  note: string;
};

const initial: FormState = {
  name: "",
  phone: "",
  date: "",
  time: "",
  guests: "2",
  note: "",
};

function Field({
  label,
  children,
  hint,
}: {
  label: string;
  children: React.ReactNode;
  hint?: string;
}) {
  return (
    <label className="block">
      <div className="text-xs font-semibold tracking-[0.22em] uppercase text-gold/90">
        {label}
      </div>
      <div className="mt-2">{children}</div>
      {hint ? <div className="mt-1 text-xs text-muted">{hint}</div> : null}
    </label>
  );
}

function Input(props: React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      {...props}
      className={cn(
        "w-full h-12 px-4 rounded-2xl bg-white/5 ring-1 ring-white/10",
        "text-foreground placeholder:text-muted/70",
        "focus:outline-none focus:ring-2 focus:ring-neon focus:ring-offset-0",
        props.className
      )}
    />
  );
}

function Textarea(props: React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <textarea
      {...props}
      className={cn(
        "w-full min-h-[120px] px-4 py-3 rounded-2xl bg-white/5 ring-1 ring-white/10",
        "text-foreground placeholder:text-muted/70",
        "focus:outline-none focus:ring-2 focus:ring-neon focus:ring-offset-0",
        props.className
      )}
    />
  );
}

export function ReservationForm() {
  const [state, setState] = useState<FormState>(initial);
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");

  const disabled = status === "sending";
  const isValid = useMemo(() => {
    return (
      state.name.trim().length >= 2 &&
      state.phone.trim().length >= 8 &&
      state.date &&
      state.time &&
      Number(state.guests) >= 1
    );
  }, [state]);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!isValid) return;
    setStatus("sending");
    await new Promise((r) => setTimeout(r, 650));
    setStatus("sent");
  }

  return (
    <Card>
      <form onSubmit={onSubmit} className="space-y-5">
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Nom">
            <Input
              value={state.name}
              onChange={(e) => setState((s) => ({ ...s, name: e.target.value }))}
              placeholder="Votre nom"
              autoComplete="name"
              required
              disabled={disabled}
            />
          </Field>
          <Field label="Téléphone" hint="Ex: +33 6 12 34 56 78">
            <Input
              value={state.phone}
              onChange={(e) => setState((s) => ({ ...s, phone: e.target.value }))}
              placeholder="+33 ..."
              autoComplete="tel"
              required
              disabled={disabled}
            />
          </Field>
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          <Field label="Date">
            <Input
              type="date"
              value={state.date}
              onChange={(e) => setState((s) => ({ ...s, date: e.target.value }))}
              required
              disabled={disabled}
            />
          </Field>
          <Field label="Heure">
            <Input
              type="time"
              value={state.time}
              onChange={(e) => setState((s) => ({ ...s, time: e.target.value }))}
              required
              disabled={disabled}
            />
          </Field>
          <Field label="Personnes">
            <Input
              type="number"
              min={1}
              max={20}
              value={state.guests}
              onChange={(e) => setState((s) => ({ ...s, guests: e.target.value }))}
              required
              disabled={disabled}
            />
          </Field>
        </div>

        <Field label="Note (optionnel)">
          <Textarea
            value={state.note}
            onChange={(e) => setState((s) => ({ ...s, note: e.target.value }))}
            placeholder="Allergies, occasion spéciale, préférences..."
            disabled={disabled}
          />
        </Field>

        <div className="flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between">
          <Button type="submit" disabled={!isValid || disabled}>
            {status === "sending"
              ? "Envoi..."
              : status === "sent"
                ? "Demande envoyée"
                : "Envoyer la demande"}
          </Button>
          <div className="text-xs text-muted">
            {status === "sent"
              ? "Nous vous recontactons rapidement pour confirmer."
              : "Ce formulaire est une démo (données fictives)."}
          </div>
        </div>
      </form>
    </Card>
  );
}

