import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Shield, User, Lock, LogIn, Eye, EyeOff, Users, AlertCircle, Wifi } from 'lucide-react';
import { useAuthStore } from '../store/authStore';
import toast from 'react-hot-toast';

export default function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const { login, loginAsGuest, isAuthenticated } = useAuthStore();
  const navigate = useNavigate();

  useEffect(() => {
    if (isAuthenticated) {
      navigate('/dashboard', { replace: true });
    }
  }, [isAuthenticated, navigate]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    await new Promise((r) => setTimeout(r, 300));

    const result = login(username, password);

    if (result.success) {
      toast.success('Login successful!');
      navigate('/dashboard');
    } else {
      setError(result.error || 'Login failed');
      setIsLoading(false);
    }
  };

  const handleGuestLogin = () => {
    loginAsGuest();
    toast.success('Logged in as Guest (Read-only)');
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0 bg-gradient-to-br from-dark-900 via-dark-800 to-dark-900" />
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-500/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyan-600/10 rounded-full blur-3xl animate-pulse delay-1000" />
      </div>

      {/* Login card */}
      <div className="relative w-full max-w-md">
        <div className="glass-card-dark cyber-border p-8">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-cyan-500/20 border border-cyan-500/40 mb-4">
              <Shield size={32} className="text-cyan-400" />
            </div>
            <h1 className="text-2xl font-bold text-slate-100">ISP NOC Command Center</h1>
            <p className="text-sm text-slate-500 mt-2">Network Operations Control Panel</p>
          </div>

          {/* Login form */}
          <form onSubmit={handleSubmit} className="space-y-5">
            {error && (
              <div className="flex items-center gap-2 p-3 rounded-lg bg-red-500/10 border border-red-500/30 text-red-400 text-sm">
                <AlertCircle size={16} />
                {error}
              </div>
            )}

            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-300">Username</label>
              <div className="relative">
                <User size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="Enter username"
                  className="w-full pl-10 pr-4 py-3 bg-dark-700/60 border border-cyan-500/20 rounded-xl
                    text-slate-200 placeholder-slate-500
                    focus:outline-none focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/20
                    transition-all duration-200"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-300">Password</label>
              <div className="relative">
                <Lock size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter password"
                  className="w-full pl-10 pr-10 py-3 bg-dark-700/60 border border-cyan-500/20 rounded-xl
                    text-slate-200 placeholder-slate-500
                    focus:outline-none focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/20
                    transition-all duration-200"
                  required={username.toLowerCase() !== 'guest'}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300 transition-colors"
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full cyber-button flex items-center justify-center gap-2 py-3 text-base font-medium"
            >
              {isLoading ? (
                <div className="w-5 h-5 border-2 border-cyan-400/30 border-t-cyan-400 rounded-full animate-spin" />
              ) : (
                <>
                  <LogIn size={18} />
                  Sign In
                </>
              )}
            </button>
          </form>

          {/* Divider */}
          <div className="flex items-center gap-4 my-6">
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-cyan-500/30 to-transparent" />
            <span className="text-xs text-slate-500">OR</span>
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-cyan-500/30 to-transparent" />
          </div>

          {/* Guest login */}
          <button
            onClick={handleGuestLogin}
            className="w-full flex items-center justify-center gap-2 py-3 px-4 bg-slate-500/10 border border-slate-500/30
              rounded-xl text-slate-400 hover:bg-slate-500/20 hover:text-slate-300
              transition-all duration-200 font-medium"
          >
            <Users size={18} />
            Continue as Guest (Read-only)
          </button>

          {/* Footer */}
          <div className="mt-6 pt-4 border-t border-cyan-500/10 flex items-center justify-center gap-2 text-xs text-slate-600">
            <Wifi size={12} className="text-cyan-500" />
            <span>ISP NOC Command Center Pro v2.0</span>
          </div>
        </div>

        {/* Role info cards */}
        <div className="mt-6 grid grid-cols-2 gap-3 text-xs">
          <div className="glass-card-dark p-3 border border-cyan-500/20">
            <div className="text-cyan-400 font-medium mb-1">Admin</div>
            <div className="text-slate-500">Full access to all features, commands, and settings</div>
          </div>
          <div className="glass-card-dark p-3 border border-slate-500/20">
            <div className="text-slate-400 font-medium mb-1">Guest</div>
            <div className="text-slate-500">Strictly read-only access, no modifications allowed</div>
          </div>
        </div>
      </div>
    </div>
  );
}
