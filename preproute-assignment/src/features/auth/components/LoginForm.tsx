import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

import {
  loginSchema,
  LoginFormValues,
} from '../schemas/loginSchema';

import { useLogin } from '../hooks/useLogin';

export function LoginForm() {
  const { mutate: login, isPending } =
    useLogin();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = (
    data: LoginFormValues
  ) => {
    login(data);
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-6"
    >
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          User ID
        </label>

        <input
          type="text"
          placeholder="Enter User ID"
          disabled={isPending}
          {...register('userId')}
          className="w-full h-12 px-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

        {errors.userId && (
          <p className="text-red-500 text-sm mt-1">
            {errors.userId.message}
          </p>
        )}
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Password
        </label>

        <input
          type="password"
          placeholder="Enter Password"
          disabled={isPending}
          {...register('password')}
          className="w-full h-12 px-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

        {errors.password && (
          <p className="text-red-500 text-sm mt-1">
            {errors.password.message}
          </p>
        )}
      </div>

      <div className="text-right">
        <button
          type="button"
          className="text-sm text-[#4F46E5] hover:underline"
        >
          Forgot password?
        </button>
      </div>

      <button
        type="submit"
        disabled={isPending}
        className="w-full h-12 rounded-lg bg-[#5B7BEA] text-white font-medium hover:bg-[#4F6EE0] transition"
      >
        {isPending
          ? 'Signing in...'
          : 'Login'}
      </button>
    </form>
  );
}