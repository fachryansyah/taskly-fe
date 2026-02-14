import { LoginForm } from "@/components/login-form";
import { login } from "@/services/user";
import { useAuthStore } from "@/stores/auth-store";
import type { LoginRequest } from "@/types/user";
import { GalleryVerticalEnd } from "lucide-react";
import { useNavigate } from "react-router";
import cookie from "react-cookies"; // npm i --save-dev @types/react-cookies

export default function Login() {
  const navigate = useNavigate();
  const authLogin = useAuthStore((s) => s.login);

  const handleSubmit = (values: LoginRequest) => {
    login(values).then((res) => {
      const apiKey = res?.data?.apiKey ?? "";
      const id = res?.data?.id ?? "";
      const name = res?.data?.name ?? "";
      const email = res?.data?.email ?? "";

      cookie.save("api_key", apiKey, {
        path: "/",
        maxAge: 60 * 60 * 24 * 7, // expired 7 hari
      });

      authLogin({
        apiKey,
        user: { id, name, email },
      });

      navigate("/", { replace: true });
    });
  };

  return (
    <div className="bg-muted flex min-h-svh flex-col items-center justify-center gap-6 p-6 md:p-10">
      <div className="flex w-full max-w-sm flex-col gap-6">
        <a href="#" className="flex items-center gap-2 self-center font-medium">
          <div className="bg-primary text-primary-foreground flex size-6 items-center justify-center rounded-md">
            <GalleryVerticalEnd className="size-4" />
          </div>
          Taskly Inc.
        </a>
        <LoginForm onLogin={handleSubmit} />
      </div>
    </div>
  );
}
