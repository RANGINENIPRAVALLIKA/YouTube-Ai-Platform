import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { DEFAULT_ROUTES } from "../../constants/app.constants.js";
import { useAuth } from "../../hooks/useAuth.js";
import { AuthFooter } from "./AuthFooter.jsx";
import { LoadingButton } from "./LoadingButton.jsx";
import { PasswordInput } from "./PasswordInput.jsx";
import { SocialDivider } from "./SocialDivider.jsx";

const initialFormState = {
  fullName: "",
  email: "",
  password: "",
  confirmPassword: "",
};

function validateRegisterForm(values) {
  const errors = {};
  const fullName = values.fullName.trim();
  const email = values.email.trim();

  if (!fullName) {
    errors.fullName = "Full name is required.";
  }

  if (!email) {
    errors.email = "Email is required.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = "Enter a valid email address.";
  }

  if (!values.password) {
    errors.password = "Password is required.";
  } else if (values.password.length < 8) {
    errors.password = "Password must be at least 8 characters.";
  } else if (values.password.length > 72) {
    errors.password = "Password must not exceed 72 characters.";
  } else if (!/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).+$/.test(values.password)) {
    errors.password = "Password must include uppercase, lowercase, and numeric characters.";
  }

  if (!values.confirmPassword) {
    errors.confirmPassword = "Confirm your password.";
  } else if (values.password !== values.confirmPassword) {
    errors.confirmPassword = "Passwords do not match.";
  }

  return errors;
}

export function RegisterForm() {
  const navigate = useNavigate();
  const { register, isLoading, authError, clearError } = useAuth();
  const [formValues, setFormValues] = useState(initialFormState);
  const [formErrors, setFormErrors] = useState({});

  function updateField(field, value) {
    clearError();
    setFormErrors((current) => ({ ...current, [field]: "" }));
    setFormValues((current) => ({ ...current, [field]: value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const errors = validateRegisterForm(formValues);
    setFormErrors(errors);

    if (Object.keys(errors).length > 0 || isLoading) {
      return;
    }

    try {
      await register(formValues);
      navigate(DEFAULT_ROUTES.LOGIN, { replace: true });
    } catch {
      // AuthContext owns the user-facing API error.
    }
  }

  return (
    <form className="space-y-5" onSubmit={handleSubmit} noValidate>
      <div>
        <label htmlFor="register-full-name" className="text-sm font-medium text-foreground">
          Full name
        </label>
        <input
          id="register-full-name"
          type="text"
          value={formValues.fullName}
          onChange={(event) => updateField("fullName", event.target.value)}
          autoComplete="name"
          aria-invalid={Boolean(formErrors.fullName)}
          aria-describedby={formErrors.fullName ? "register-full-name-error" : undefined}
          className="mt-2 w-full rounded-xl border border-border bg-background px-3 py-3 text-sm outline-none transition focus:border-primary focus:ring-4 focus:ring-primary/15"
        />
        {formErrors.fullName && (
          <p id="register-full-name-error" className="mt-2 text-sm text-error">
            {formErrors.fullName}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="register-email" className="text-sm font-medium text-foreground">
          Email
        </label>
        <input
          id="register-email"
          type="email"
          value={formValues.email}
          onChange={(event) => updateField("email", event.target.value)}
          autoComplete="email"
          aria-invalid={Boolean(formErrors.email)}
          aria-describedby={formErrors.email ? "register-email-error" : undefined}
          className="mt-2 w-full rounded-xl border border-border bg-background px-3 py-3 text-sm outline-none transition focus:border-primary focus:ring-4 focus:ring-primary/15"
        />
        {formErrors.email && (
          <p id="register-email-error" className="mt-2 text-sm text-error">
            {formErrors.email}
          </p>
        )}
      </div>

      <PasswordInput
        id="register-password"
        label="Password"
        value={formValues.password}
        onChange={(event) => updateField("password", event.target.value)}
        autoComplete="new-password"
        error={formErrors.password}
      />

      <PasswordInput
        id="register-confirm-password"
        label="Confirm password"
        value={formValues.confirmPassword}
        onChange={(event) => updateField("confirmPassword", event.target.value)}
        autoComplete="new-password"
        error={formErrors.confirmPassword}
      />

      {authError && (
        <div className="rounded-xl border border-error/25 bg-error/10 px-3 py-2 text-sm text-error">
          {authError}
        </div>
      )}

      <LoadingButton isLoading={isLoading}>Create account</LoadingButton>

      <SocialDivider />

      <AuthFooter
        prompt="Already have an account?"
        linkLabel="Sign in"
        to={DEFAULT_ROUTES.LOGIN}
      />
    </form>
  );
}
