import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff } from 'lucide-react';
import { useMeridian } from '../context/MeridianContext.jsx';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function Login() {
  const navigate = useNavigate();
  const { loginUser } = useMeridian();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState('');

  const validate = () => {
    const nextErrors = {};
    if (!email.trim()) {
      nextErrors.email = 'Email address is required.';
    } else if (!EMAIL_REGEX.test(email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }

    if (!password) {
      nextErrors.password = 'Password is required.';
    } else if (password.length < 6) {
      nextErrors.password = 'Password must be at least 6 characters.';
    }
    return nextErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormError('');
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const result = loginUser({ email, password });
    if (!result.ok) {
      setFormError(result.error);
      return;
    }

    navigate('/');
  };

  return (
    <div className="max-w-md mx-auto px-4 sm:px-6 py-14">
      <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-6">
        <div className="space-y-1.5">
          <p className="text-xs font-semibold text-violet-700">Meridian Account</p>
          <h1 className="text-2xl font-bold tracking-tight text-slate-950">
            Log in to your workspace
          </h1>
          <p className="text-sm text-slate-600">
            Simulated frontend sign-in. No backend account or external server is used.
          </p>
        </div>

        {formError && (
          <div
            role="alert"
            className="p-3 bg-red-50 border border-red-200 rounded-lg text-xs font-medium text-red-700"
          >
            {formError}
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate className="space-y-4">
          <div className="space-y-1.5">
            <label htmlFor="login-email" className="block text-xs font-semibold text-slate-800">
              Email address
            </label>
            <input
              id="login-email"
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (errors.email) setErrors((prev) => ({ ...prev, email: '' }));
              }}
              placeholder="alex@example.com"
              className={`w-full px-3.5 py-2.5 bg-slate-50 border rounded-lg text-sm text-slate-950 placeholder:text-slate-400 focus:outline-none focus:bg-white ${
                errors.email ? 'border-red-400' : 'border-slate-200 focus:border-violet-600'
              }`}
            />
            {errors.email && <p className="text-xs text-red-600">{errors.email}</p>}
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="login-password"
              className="block text-xs font-semibold text-slate-800"
            >
              Password
            </label>
            <div className="relative">
              <input
                id="login-password"
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  if (errors.password) setErrors((prev) => ({ ...prev, password: '' }));
                }}
                placeholder="Minimum 6 characters"
                className={`w-full px-3.5 py-2.5 pr-10 bg-slate-50 border rounded-lg text-sm text-slate-950 placeholder:text-slate-400 focus:outline-none focus:bg-white ${
                  errors.password
                    ? 'border-red-400'
                    : 'border-slate-200 focus:border-violet-600'
                }`}
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-700 cursor-pointer"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
            {errors.password && <p className="text-xs text-red-600">{errors.password}</p>}
          </div>

          <button
            type="submit"
            className="w-full py-2.5 bg-slate-900 hover:bg-violet-700 text-white text-sm font-semibold rounded-lg transition-colors cursor-pointer"
          >
            Log in
          </button>
        </form>

        <p className="text-center text-xs text-slate-600 pt-2 border-t border-slate-100">
          New to Meridian?{' '}
          <Link to="/signup" className="font-semibold text-violet-700 hover:text-violet-900">
            Create an account
          </Link>
        </p>
      </div>
    </div>
  );
}
