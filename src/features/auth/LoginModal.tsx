import React, { useEffect, useState } from "react";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import { closeAuthModal, loginDummyUser } from "./authSlice";

export const LoginModal: React.FC = () => {
  const dispatch = useAppDispatch();
  const isModalOpen = useAppSelector((state) => state.auth.isModalOpen);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberSession, setRememberSession] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const resetLocalState = () => {
    setShowPassword(false);
    setIsSubmitting(false);
    setErrorMessage(null);
  };

  useEffect(() => {
    if (!isModalOpen) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && !isSubmitting) {
        resetLocalState();
        dispatch(closeAuthModal());
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isModalOpen, isSubmitting, dispatch]);

  if (!isModalOpen) return null;

  const handleClose = () => {
    if (isSubmitting) return;
    resetLocalState();
    dispatch(closeAuthModal());
  };

  const completeSignIn = (payload?: { email?: string; username?: string }) => {
    setIsSubmitting(true);
    setErrorMessage(null);

    window.setTimeout(() => {
      dispatch(loginDummyUser(payload));
      resetLocalState();
    }, 350);
  };

  const handleInstantDemoLogin = () => {
    completeSignIn();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const trimmedEmail = email.trim();
    const trimmedPassword = password.trim();

    if (!trimmedEmail && !trimmedPassword) {
      setErrorMessage("Please enter your email or username and password.");
      return;
    }
    if (!trimmedEmail) {
      setErrorMessage("Please enter your email address or username.");
      return;
    }
    if (!trimmedPassword) {
      setErrorMessage("Please enter your password.");
      return;
    }

    completeSignIn({ email: trimmedEmail });
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="login-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-xs dark:bg-black/80"
      onClick={handleClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-2xl dark:border-slate-800 dark:bg-[#111519]"
      >
        <div className="flex items-start justify-between border-b border-slate-200/80 bg-slate-50/80 px-5 py-4 dark:border-slate-800/90 dark:bg-[#151a1f]">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <h2
                id="login-modal-title"
                className="text-base font-extrabold tracking-tight text-slate-900 dark:text-white"
              >
                Sign In to Account
              </h2>
              <span className="rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 text-[10px] font-bold tracking-wide text-emerald-700 uppercase dark:text-emerald-400">
                Demo
              </span>
            </div>
            <p className="mt-1.5 text-xs text-slate-500 dark:text-slate-400 text-left">
              Access real-mode launch and track your session balance.
            </p>
          </div>

          <button
            type="button"
            onClick={handleClose}
            disabled={isSubmitting}
            aria-label="Close sign in dialog"
            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-slate-200 bg-white text-xs font-bold text-slate-500 transition hover:border-slate-300 hover:text-slate-900 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:bg-[#1c2228] dark:text-slate-400 dark:hover:border-slate-700 dark:hover:text-white"
          >
            ✕
          </button>
        </div>

        <div className="p-5">
          {errorMessage && (
            <div
              role="alert"
              className="mb-4 flex items-start justify-center gap-2 rounded-xl border border-red-500/30 bg-red-500/10 px-3.5 py-2.5 text-xs font-medium text-red-700 dark:text-red-300"
            >
              <span>{errorMessage}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate className="space-y-3.5">
            <div>
              <label
                htmlFor="auth-email"
                className="block text-xs font-semibold text-slate-700 dark:text-slate-300 text-left"
              >
                Email or Username
              </label>
              <input
                id="auth-email"
                name="email"
                type="text"
                autoComplete="username"
                disabled={isSubmitting}
                value={email}
                placeholder="player@example.com"
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (errorMessage) setErrorMessage(null);
                }}
                className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-xs text-slate-900 placeholder:text-slate-400 transition outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 disabled:opacity-60 dark:border-slate-700 dark:bg-[#0d1013] dark:text-white dark:placeholder:text-slate-500"
              />
            </div>

            <div>
              <div className="flex items-center justify-between">
                <label
                  htmlFor="auth-password"
                  className="block text-xs font-semibold text-slate-700 dark:text-slate-300 text-left"
                >
                  Password
                </label>
                <span className="text-[11px] text-slate-400 dark:text-slate-500">
                  Any password accepted in demo
                </span>
              </div>
              <div className="relative mt-1.5">
                <input
                  id="auth-password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  disabled={isSubmitting}
                  value={password}
                  placeholder="••••••••••••"
                  onChange={(e) => {
                    setPassword(e.target.value);
                    if (errorMessage) setErrorMessage(null);
                  }}
                  className="w-full rounded-xl border border-slate-300 bg-white py-2.5 pr-10 pl-3.5 text-xs text-slate-900 placeholder:text-slate-400 transition outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 disabled:opacity-60 dark:border-slate-700 dark:bg-[#0d1013] dark:text-white dark:placeholder:text-slate-500"
                />
                <button
                  type="button"
                  disabled={isSubmitting}
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  aria-pressed={showPassword}
                  className="absolute inset-y-0 right-0 flex w-10 cursor-pointer items-center justify-center text-slate-400 transition hover:text-slate-700 focus-visible:ring-2 focus-visible:ring-emerald-400 focus-visible:outline-none disabled:cursor-not-allowed dark:text-slate-500 dark:hover:text-slate-200"
                >
                  {showPassword ? (
                    <svg
                      viewBox="0 0 24 24"
                      className="h-4 w-4"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={2}
                      aria-hidden="true"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M3.98 8.223A10.477 10.477 0 0 0 1.934 12C3.226 16.338 7.244 19.5 12 19.5c.993 0 1.953-.138 2.863-.395M6.228 6.228A10.451 10.451 0 0 1 12 4.5c4.756 0 8.773 3.162 10.065 7.498a10.522 10.522 0 0 1-4.293 5.774M6.228 6.228 3 3m3.228 3.228 3.65 3.65m7.894 7.894L21 21m-3.228-3.228-3.65-3.65m0 0a3 3 0 1 0-4.243-4.243m4.242 4.242L9.88 9.88"
                      />
                    </svg>
                  ) : (
                    <svg
                      viewBox="0 0 24 24"
                      className="h-4 w-4"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={2}
                      aria-hidden="true"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M2.036 12.322a1.012 1.012 0 0 1 0-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178Z"
                      />
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"
                      />
                    </svg>
                  )}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between pt-0.5">
              <label className="flex cursor-pointer items-center gap-2 text-xs text-slate-600 select-none dark:text-slate-400">
                <input
                  type="checkbox"
                  checked={rememberSession}
                  disabled={isSubmitting}
                  onChange={(e) => setRememberSession(e.target.checked)}
                  className="h-3.5 w-3.5 rounded border-slate-300 accent-emerald-500"
                />
                <span>Keep session active</span>
              </label>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="mt-1 w-full cursor-pointer rounded-xl bg-emerald-500 px-4 py-2.5 text-xs font-extrabold text-slate-950 shadow-sm transition hover:bg-emerald-400 focus-visible:ring-2 focus-visible:ring-emerald-400 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isSubmitting ? "Signing in..." : "Sign In"}
            </button>
          </form>

          <div className="my-4 flex items-center gap-3">
            <div className="h-px flex-1 bg-slate-200 dark:bg-slate-800" />
            <span className="text-[11px] font-medium text-slate-400 dark:text-slate-500">
              or quick test
            </span>
            <div className="h-px flex-1 bg-slate-200 dark:bg-slate-800" />
          </div>

          <button
            type="button"
            disabled={isSubmitting}
            onClick={handleInstantDemoLogin}
            className="w-full cursor-pointer rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-xs font-bold text-slate-800 transition hover:border-slate-300 hover:bg-slate-100 focus-visible:ring-2 focus-visible:ring-emerald-400 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-60 dark:border-slate-800 dark:bg-[#171c21] dark:text-slate-200 dark:hover:border-slate-700 dark:hover:bg-[#1e242b]"
          >
            Continue as Demo Player (€1,250.00)
          </button>
        </div>
      </div>
    </div>
  );
};
