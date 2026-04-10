import type { Metadata } from "next";
import LoginForm from "@/components/auth/LoginForm";

export const metadata: Metadata = {
  title: "Login — CirQit",
  description: "Sign in to your CirQit account.",
  robots: { index: false, follow: false },
};

export default function LoginPage() {
  return (
    <div
      style={{
        minHeight: "calc(100vh - 94px)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "linear-gradient(160deg,#fff 0%,#f0f4ff 100%)",
        padding: 24,
      }}
    >
      <LoginForm />
    </div>
  );
}
