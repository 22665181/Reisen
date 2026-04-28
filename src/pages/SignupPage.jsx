import AuthLayout from "../components/AuthLayout";
import SignupForm from "../components/SignupForm";

export default function SignupPage() {
  return (
    <AuthLayout
      title="Create your Reisen account"
      subtitle="Plan trips, share lists with friends, and discover new places."
      switchText="Already have an account?"
      switchLinkText="Log in"
      switchHref="/login"
    >
      <SignupForm />
    </AuthLayout>
  );
}
