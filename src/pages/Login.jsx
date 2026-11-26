import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";

export default function Login() {
  const { user, login } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (user) navigate("/dashboard");
  }, [user, navigate]);

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col">
      <header className="bg-indigo-600 px-6 py-4">
        <img
          src="/aun-logo.png"
          alt="American University of Nigeria"
          className="h-10 w-auto"
        />
      </header>

      <main className="flex-1 flex items-center justify-center px-4 py-10">
        <div className="bg-white p-10 rounded-2xl shadow-xl border border-slate-200 flex flex-col items-center gap-6 w-full max-w-md">
          <div className="flex flex-col items-center gap-2">
            <h1 className="text-slate-900 text-3xl font-bold tracking-tight">PureNode</h1>
            <p className="text-slate-500 text-sm text-center">
              The academic resource vault for AUN students
            </p>
          </div>

          <div className="w-full h-px bg-slate-200" />

          <button
            onClick={login}
            className="w-full flex items-center justify-center gap-3 bg-white hover:bg-slate-50 border border-slate-300 text-slate-800 font-semibold py-3 px-6 rounded-xl transition-all duration-200 shadow-sm"
          >
            <img
              src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg"
              alt="Google"
              className="w-5 h-5"
            />
            Continue with Google
          </button>

          <p className="text-slate-400 text-xs text-center">
            Sign in with your Google account to browse and share course resources
          </p>
        </div>
      </main>

      <footer className="py-4 text-center text-xs text-slate-400">
        American University of Nigeria · School of Information Technology and Computing
      </footer>
    </div>
  );
}