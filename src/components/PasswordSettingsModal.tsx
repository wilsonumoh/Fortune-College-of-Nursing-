import React, { useState, useEffect } from 'react';
import {
  X,
  KeyRound,
  Lock,
  CheckCircle2,
  AlertCircle,
  ShieldCheck,
  Eye,
  EyeOff,
} from 'lucide-react';
import { FirebaseService } from '../services/firebaseService';
import { User } from '../types';

interface PasswordSettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentUser: User;
  onPasswordUpdated?: () => void;
}

export const PasswordSettingsModal: React.FC<PasswordSettingsModalProps> = ({
  isOpen,
  onClose,
  currentUser,
  onPasswordUpdated,
}) => {
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPasswords, setShowPasswords] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const providers = FirebaseService.auth.getAuthProviders();
  const hasPasswordProvider = providers.includes('password');

  useEffect(() => {
    if (!isOpen) return;
    setCurrentPassword('');
    setNewPassword('');
    setConfirmPassword('');
    setShowPasswords(false);
    setError(null);
    setSuccess(null);
  }, [isOpen]);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);

    if (hasPasswordProvider && !currentPassword) {
      setError('Enter your current password to verify your identity.');
      return;
    }

    if (newPassword.length < 6) {
      setError('New password must be at least 6 characters long.');
      return;
    }

    if (newPassword !== confirmPassword) {
      setError('New password and confirmation do not match.');
      return;
    }

    setLoading(true);
    const res = await FirebaseService.auth.changeOwnPassword({
      currentPassword: hasPasswordProvider ? currentPassword : undefined,
      newPassword,
    });
    setLoading(false);

    if (!res.success) {
      setError(res.error || 'Unable to update password.');
      return;
    }

    setCurrentPassword('');
    setNewPassword('');
    setConfirmPassword('');
    setSuccess(
      hasPasswordProvider
        ? 'Your password has been updated successfully.'
        : 'Password credential linked! You can now sign in with your email and new password as well as Google.'
    );
    onPasswordUpdated?.();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/65 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 overflow-y-auto animate-in fade-in">
      <div className="bg-white w-full max-w-md rounded-2xl shadow-2xl border border-[#E5EAF0] overflow-hidden max-h-[92vh] overflow-y-auto my-auto">
        <div className="bg-[#0A2540] text-white px-4 sm:px-6 py-4 flex items-start justify-between gap-3 sm:gap-4">
          <div className="min-w-0">
            <div className="flex items-center gap-1.5 text-[11px] font-bold text-[#00A8B5] uppercase tracking-wider">
              <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
              <span>Account Security</span>
            </div>
            <h3 className="font-bold text-lg mt-0.5">Manage Your Password</h3>
            <p className="text-[11px] text-slate-300 mt-0.5 truncate">
              {currentUser.name} · {currentUser.email}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close password settings"
            className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-slate-300 hover:text-white transition-colors cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-4 sm:p-6 space-y-4 text-xs">
          <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-700 leading-relaxed">
            {hasPasswordProvider ? (
              <span>
                Verify your current password to set a new password for your institutional portal
                account.
              </span>
            ) : (
              <span>
                You signed in with <strong>Google</strong>. Set a password below and confirm via
                Google popup so you can also sign in with your email and password.
              </span>
            )}
          </div>

          {error && (
            <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 flex items-start gap-2">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          {success && (
            <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-emerald-600" />
              <span>{success}</span>
            </div>
          )}

          {hasPasswordProvider && (
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Current Password</label>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                <input
                  type={showPasswords ? 'text' : 'password'}
                  required
                  value={currentPassword}
                  onChange={(e) => setCurrentPassword(e.target.value)}
                  placeholder="Enter your current password"
                  className="w-full pl-9 pr-10 py-2 rounded-xl border border-slate-200 focus:outline-hidden focus:border-[#00A8B5]"
                />
                <button
                  type="button"
                  onClick={() => setShowPasswords(!showPasswords)}
                  aria-label={showPasswords ? 'Hide passwords' : 'Show passwords'}
                  className="absolute right-3 top-2.5 text-slate-400 hover:text-slate-700 cursor-pointer"
                >
                  {showPasswords ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>
          )}

          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="block font-semibold text-slate-700">
                New Password (min 6 chars)
              </label>
              {!hasPasswordProvider && (
                <button
                  type="button"
                  onClick={() => setShowPasswords(!showPasswords)}
                  className="text-[11px] font-semibold text-[#00A8B5] hover:underline cursor-pointer"
                >
                  {showPasswords ? 'Hide' : 'Show'}
                </button>
              )}
            </div>
            <div className="relative">
              <KeyRound className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
              <input
                type={showPasswords ? 'text' : 'password'}
                required
                minLength={6}
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                placeholder="Enter new password"
                className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 focus:outline-hidden focus:border-[#00A8B5]"
              />
            </div>
          </div>

          <div>
            <label className="block font-semibold text-slate-700 mb-1">
              Confirm New Password
            </label>
            <div className="relative">
              <KeyRound className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
              <input
                type={showPasswords ? 'text' : 'password'}
                required
                minLength={6}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Re-enter new password"
                className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 focus:outline-hidden focus:border-[#00A8B5]"
              />
            </div>
          </div>

          <p className="text-[11px] text-slate-500 leading-relaxed">
            Forgotten passwords cannot be self-reset without verification—if you are ever locked out,
            submit a password reset request from the Login dialog for Super Admin approval.
          </p>

          <div className="pt-2 border-t border-slate-100 flex flex-wrap items-center justify-end gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold cursor-pointer"
            >
              Close
            </button>
            <button
              type="submit"
              disabled={loading}
              className="px-5 py-2 rounded-xl bg-[#00A8B5] hover:bg-[#00929e] disabled:opacity-60 text-white font-bold flex items-center gap-1.5 cursor-pointer"
            >
              <KeyRound className="w-3.5 h-3.5" />
              <span>
                {loading
                  ? 'Updating...'
                  : hasPasswordProvider
                  ? 'Update Password'
                  : 'Set Account Password'}
              </span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
