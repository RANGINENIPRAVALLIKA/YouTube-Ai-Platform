import { AuthCard } from "../../components/auth/AuthCard.jsx";
import { AuthHeader } from "../../components/auth/AuthHeader.jsx";
import { RegisterForm } from "../../components/auth/RegisterForm.jsx";

export function RegisterPage() {
  return (
    <AuthCard>
      <AuthHeader
        title="Create your account"
        description="Start building a personal AI learning workspace from YouTube videos."
      />
      <RegisterForm />
    </AuthCard>
  );
}
