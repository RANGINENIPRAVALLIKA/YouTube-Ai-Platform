import { useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";
import { DEFAULT_ROUTES } from "../../constants/app.constants.js";
import { useAuth } from "../../hooks/useAuth.js";
import { AuthFooter } from "./AuthFooter.jsx";
import { LoadingButton } from "./LoadingButton.jsx";
import { PasswordInput } from "./PasswordInput.jsx";
import { SocialDivider } from "./SocialDivider.jsx";

const initialFormState = {
  email: "",
  password: "",
  rememberMe: true,
};

function validateLoginForm(values) {
  const errors = {};
  const email = values.email.trim();

  if (!email) {
    errors.email = "Email is required.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = "Enter a valid email address.";
  }

  if (!values.password) {
    errors.password = "Password is required.";
  }

  return errors;
}

export function LoginForm() {
  const navigate = useNavigate();
  const location = useLocation();
  const { login, isLoading, authError, clearError } = useAuth();
  const [formValues, setFormValues] = useState(initialFormState);
  const [formErrors, setFormErrors] = useState({});

  function updateField(field, value) {
    clearError();
    setFormErrors((current) => ({ ...current, [field]: "" }));
    setFormValues((current) => ({ ...current, [field]: value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const errors = validateLoginForm(formValues);
    setFormErrors(errors);

    if (Object.keys(errors).length > 0 || isLoading) {
      return;
    }

    try {
      await login(formValues);
      navigate(location.state?.from ?? DEFAULT_ROUTES.DASHBOARD, { replace: true });
    } catch {
      // AuthContext owns the user-facing API error.
    }
  }

  return (
    <form className="space-y-5" onSubmit={handleSubmit} noValidate>
      <div>
        <label htmlFor="login-email" className="text-sm font-medium text-foreground">
          Email
        </label>
        <input
          id="login-email"
          type="email"
          value={formValues.email}
          onChange={(event) => updateField("email", event.target.value)}
          autoComplete="email"
          aria-invalid={Boolean(formErrors.email)}
          aria-describedby={formErrors.email ? "login-email-error" : undefined}
          className="mt-2 w-full rounded-xl border border-border bg-background px-3 py-3 text-sm outline-none transition placeholder:text-foreground/35 focus:border-primary focus:ring-4 focus:ring-primary/15"
        />
        {formErrors.email && (
          <p id="login-email-error" className="mt-2 text-sm text-error">
            {formErrors.email}
          </p>
        )}
      </div>

      <PasswordInput
        id="login-password"
        label="Password"
        value={formValues.password}
        onChange={(event) => updateField("password", event.target.value)}
        autoComplete="current-password"
        error={formErrors.password}
      />

      <div className="flex items-center justify-between gap-4">
        <label className="flex items-center gap-2 text-sm text-foreground/68">
          <input
            type="checkbox"
            checked={formValues.rememberMe}
            onChange={(event) => updateField("rememberMe", event.target.checked)}
            className="size-4 rounded border-border text-primary focus:ring-primary"
          />
          Remember me
        </label>
        <button
          type="button"
          className="text-sm font-medium text-primary transition hover:text-primary/80"
        >
          Forgot password?
        </button>
      </div>

      {authError && (
        <div className="rounded-xl border border-error/25 bg-error/10 px-3 py-2 text-sm text-error">
          {authError}
        </div>
      )}

      <LoadingButton isLoading={isLoading}>Sign in</LoadingButton>

      <SocialDivider />

      <AuthFooter
        prompt="New to the platform?"
        linkLabel="Create an account"
        to={DEFAULT_ROUTES.REGISTER}
      />
    </form>
  );
}
