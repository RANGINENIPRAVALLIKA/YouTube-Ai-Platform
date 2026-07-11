import { AuthCard } from "../../components/auth/AuthCard.jsx";
import { AuthHeader } from "../../components/auth/AuthHeader.jsx";
import { LoginForm } from "../../components/auth/LoginForm.jsx";

export function LoginPage() {
  return (
    <AuthCard>
      <AuthHeader
        title="Welcome back"
        description="Sign in to continue learning from your saved YouTube videos."
      />
      <LoginForm />
    </AuthCard>
  );
}
