import { LoginForm } from '@/features/auth/components/LoginForm';
import LoginIllustration from '@/assets/login-illustration.svg';
import LoginLogo from '@/assets/login.svg';

export default function LoginPage() {
  return (
    <div className="flex min-h-screen bg-[#F5F7FB]">
      {/* Left Section */}
      <div className="hidden md:flex w-1/2 items-center justify-center bg-[#EEF3FB]">
        <img
          src={LoginIllustration}
          alt="Login Illustration"
          className="w-[70%] max-w-[500px]"
        />
      </div>

      {/* Right Section */}
      <div className="flex w-full md:w-1/2 items-center justify-center bg-white">
        <div className="w-full max-w-md px-8">
          <img
            src={LoginLogo}
            alt="Preproute"
            className="h-10 mb-8"
          />

          <h1 className="text-3xl font-semibold text-[#111827] mb-2">
            Login
          </h1>

          <p className="text-sm text-gray-500 mb-8">
            Use your company provided Login credentials
          </p>

          <LoginForm />
        </div>
      </div>
    </div>  
  );
}