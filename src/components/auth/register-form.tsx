"use client";

import { useState, useTransition, type FormEvent } from "react";

import { registerUser } from "@/server/actions/auth";
import { AUTH_FORM_STATE_INICIAL, type AuthFormState } from "@/server/actions/auth-state";

type Campo = "name" | "email" | "password" | "confirmPassword";

const inputClass =
  "min-h-12 w-full border border-[#cfc9bd] bg-[#faf8f2] px-3.5 text-sm text-[#20251f] outline-none transition focus:border-[#ba4b34] focus:ring-2 focus:ring-[#ff7757]/20";

function FieldError({ messages }: { messages?: string[] }) {
  if (!messages?.length) return null;

  return <p className="text-xs text-rose-700">{messages[0]}</p>;
}

export function RegisterForm({ callbackUrl }: { callbackUrl?: string }) {
  const [state, setState] = useState<AuthFormState>(AUTH_FORM_STATE_INICIAL);
  const [pending, startTransition] = useTransition();
  const [valores, setValores] = useState<Record<Campo, string>>({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const fieldErrors = state.fieldErrors ?? {};

  function cambiar(campo: Campo, valor: string) {
    setValores((actuales) => ({ ...actuales, [campo]: valor }));
  }

  function alEnviar(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);

    startTransition(async () => {
      // En éxito la acción redirige y esta promesa no vuelve; ante un error se
      // conserva lo escrito para corregir solo el campo marcado.
      const resultado = await registerUser(state, formData);

      setState(resultado);
    });
  }

  return (
    <form onSubmit={alEnviar} className="space-y-4" noValidate>
      {callbackUrl ? (
        <input type="hidden" name="callbackUrl" value={callbackUrl} />
      ) : null}

      {state.status === "error" && state.message ? (
        <p className="border border-rose-300 bg-rose-50 px-4 py-3 text-sm text-rose-800" role="alert">
          {state.message}
        </p>
      ) : null}

      <div className="space-y-1.5">
        <label htmlFor="name" className="block text-xs font-semibold text-[#3b4039]">
          Nombre
        </label>
        <input
          id="name"
          name="name"
          type="text"
          autoComplete="name"
          required
          value={valores.name}
          onChange={(event) => cambiar("name", event.target.value)}
          className={inputClass}
        />
        <FieldError messages={fieldErrors.name} />
      </div>

      <div className="space-y-1.5">
        <label htmlFor="email" className="block text-xs font-semibold text-[#3b4039]">
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          required
          value={valores.email}
          onChange={(event) => cambiar("email", event.target.value)}
          className={inputClass}
        />
        <FieldError messages={fieldErrors.email} />
      </div>

      <div className="space-y-1.5">
        <label htmlFor="password" className="block text-xs font-semibold text-[#3b4039]">
          Contraseña
        </label>
        <input
          id="password"
          name="password"
          type="password"
          autoComplete="new-password"
          required
          minLength={8}
          value={valores.password}
          onChange={(event) => cambiar("password", event.target.value)}
          className={inputClass}
        />
        <FieldError messages={fieldErrors.password} />
        <p className="text-[11px] text-[#77796f]">Mínimo 8 caracteres.</p>
      </div>

      <div className="space-y-1.5">
        <label htmlFor="confirmPassword" className="block text-xs font-semibold text-[#3b4039]">
          Repite la contraseña
        </label>
        <input
          id="confirmPassword"
          name="confirmPassword"
          type="password"
          autoComplete="new-password"
          required
          value={valores.confirmPassword}
          onChange={(event) => cambiar("confirmPassword", event.target.value)}
          className={inputClass}
        />
        <FieldError messages={fieldErrors.confirmPassword} />
      </div>

      <button
        type="submit"
        disabled={pending}
        className="min-h-12 w-full bg-[#20251f] px-4 text-sm font-semibold text-[#f4f0e6] transition hover:bg-[#ba4b34] hover:text-[#20251f] disabled:cursor-wait disabled:opacity-60"
      >
        {pending ? "Creando cuenta…" : "Crear cuenta"}
      </button>
    </form>
  );
}
