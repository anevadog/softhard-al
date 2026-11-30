import Link from "next/link";

import { AuthFrame } from "@/components/auth/auth-frame";
import { LoginForm } from "@/components/auth/login-form";
import { rutaInternaSegura } from "@/lib/navigation";

export const metadata = {
  title: "Iniciar sesión",
};

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{
    registrado?: string;
    callbackUrl?: string | string[];
  }>;
}) {
  const { registrado, callbackUrl: callbackUrlRaw } = await searchParams;
  const callbackUrl = rutaInternaSegura(callbackUrlRaw) ?? undefined;
  const registroHref = callbackUrl
    ? `/register?callbackUrl=${encodeURIComponent(callbackUrl)}`
    : "/register";

  return (
    <AuthFrame
      mode="login"
      title="Inicia sesión"
      description="Accede a tu área de cliente para seguir tu reparación y consultar tus pedidos."
      notice={registrado === "1" ? (
        <p className="mb-5 border border-[#ba4b34]/25 bg-[#f4e5dc] px-4 py-3 text-sm text-[#6b3125]" role="status">
          Cuenta creada. Ya puedes iniciar sesión.
        </p>
      ) : null}
      footer={<>
          ¿No tienes cuenta?{" "}
          <Link href={registroHref} className="font-semibold text-[#ba4b34] underline decoration-[#ba4b34]/40 underline-offset-4 hover:decoration-[#ba4b34]">
            Regístrate
          </Link>
        </>}
    >
      <LoginForm callbackUrl={callbackUrl} />
    </AuthFrame>
  );
}
