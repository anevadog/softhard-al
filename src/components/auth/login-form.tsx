"use client";

import { useState, useTransition, type FormEvent } from "react";

import { loginUser } from "@/server/actions/auth";
import { AUTH_FORM_STATE_INICIAL, type AuthFormState } from "@/server/actions/auth-state";

export function LoginForm({ callbackUrl }: { callbackUrl?: string }) {
  const [state, setState] = useState<AuthFormState>(AUTH_FORM_STATE_INICIAL);
  const [pending, startTransition] = useTransition();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  function alEnviar(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);

    startTransition(async () => {
      // En éxito la acción redirige y esta promesa no vuelve; ante un error se
      // conserva lo escrito (con `action={...}` React vaciaría el formulario).
      const resultado = await loginUser(state, formData);

      setState(resultado);
    });
  }

  return (
    <form onSubmit={alEnviar} className="space-y-5" noValidate>
      {callbackUrl ? (
        <input type="hidden" name="callbackUrl" value={callbackUrl} />
      ) : null}

      {state.status === "error" && state.message ? (
        <p className="border border-rose-300 bg-rose-50 px-4 py-3 text-sm text-rose-800" role="alert">
          {state.message}
        </p>
      ) : null}

      <div className="space-y-2">
        <label htmlFor="email" className="block text-xs font-semibold text-[#3b4039]">
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          required
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          className="min-h-12 w-full border border-[#cfc9bd] bg-[#faf8f2] px-3.5 text-sm text-[#20251f] outline-none transition focus:border-[#ba4b34] focus:ring-2 focus:ring-[#ff7757]/20"
        />
      </div>

      <div className="space-y-2">
        <label htmlFor="password" className="block text-xs font-semibold text-[#3b4039]">
          Contraseña
        </label>
        <input
          id="password"
          name="password"
          type="password"
          autoComplete="current-password"
          required
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          className="min-h-12 w-full border border-[#cfc9bd] bg-[#faf8f2] px-3.5 text-sm text-[#20251f] outline-none transition focus:border-[#ba4b34] focus:ring-2 focus:ring-[#ff7757]/20"
        />
      </div>

      <button
        type="submit"
        disabled={pending}
        className="min-h-12 w-full bg-[#20251f] px-4 text-sm font-semibold text-[#f4f0e6] transition hover:bg-[#ba4b34] hover:text-[#20251f] disabled:cursor-wait disabled:opacity-60"
      >
        {pending ? "Entrando…" : "Entrar"}
      </button>
    </form>
  );
}
