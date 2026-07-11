import { AuthProvider } from "./AuthContext.jsx";
import { LearningProvider } from "./LearningContext.jsx";
import { ThemeProvider } from "./ThemeContext.jsx";
import { ToastProvider } from "./ToastContext.jsx";
import { UserProvider } from "./UserContext.jsx";

export function AppProviders({ children }) {
  return (
    <ThemeProvider>
      <AuthProvider>
        <UserProvider>
          <LearningProvider>
            <ToastProvider>{children}</ToastProvider>
          </LearningProvider>
        </UserProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}
