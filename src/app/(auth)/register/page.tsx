import Link from "next/link";

import { AuthFrame } from "@/components/auth/auth-frame";
import { RegisterForm } from "@/components/auth/register-form";
import { rutaInternaSegura } from "@/lib/navigation";

export const metadata = {
  title: "Crear cuenta",
};

export default async function RegisterPage({
  searchParams,
}: {
  searchParams: Promise<{ callbackUrl?: string | string[] }>;
}) {
  const { callbackUrl: callbackUrlRaw } = await searchParams;
  const callbackUrl = rutaInternaSegura(callbackUrlRaw) ?? undefined;
  const loginHref = callbackUrl
    ? `/login?callbackUrl=${encodeURIComponent(callbackUrl)}`
    : "/login";

  return (
    <AuthFrame
      mode="register"
      title="Crear cuenta"
      description="Regístrate para solicitar un servicio técnico y seguir todo desde tu área de cliente."
      footer={<>
        ¿Ya tienes cuenta?{" "}
        <Link href={loginHref} className="font-semibold text-[#ba4b34] underline decoration-[#ba4b34]/40 underline-offset-4 hover:decoration-[#ba4b34]">
          Inicia sesión
        </Link>
      </>}
    >
      <RegisterForm callbackUrl={callbackUrl} />
    </AuthFrame>
  );
}
