import AuthLayout from "../components/AuthLayout";
import LoginForm from "../components/LoginForm";

export default function LoginPage() {
  return (
    <AuthLayout
      title="Log in to Reisen"
      subtitle="Access your bucket lists, journeys, and saved destinations."
      switchText="Don't have an account?"
      switchLinkText="Sign up"
      switchHref="/signup"
    >
      <LoginForm />
    </AuthLayout>
  );
}
