import React, { useState, useEffect } from 'react';
import {
  X,
  Lock,
  Mail,
  User as UserIcon,
  ShieldCheck,
  KeyRound,
  ArrowRight,
  CheckCircle2,
  AlertCircle,
  RefreshCw,
  Building2,
  UserPlus,
} from 'lucide-react';
import { FirebaseService } from '../services/firebaseService';
import { BOOTSTRAP_ADMIN_EMAIL } from '../lib/firebase';
import { User, UserRole } from '../types';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAuthenticated: (user: User) => void;
  targetRole?: UserRole | null;
  currentUser?: User;
}

type AuthTab = 'signin' | 'signup' | 'reset-password' | 'verify-email';

export const SELF_SIGNUP_ROLES: UserRole[] = ['applicant', 'student', 'parent', 'alumni'];

export const PORTAL_ROLE_DETAILS: Record<
  Exclude<UserRole, 'public'>,
  {
    portalTitle: string;
    roleLabel: string;
    scopeSummary: string;
    allowsSelfSignup: boolean;
  }
> = {
  applicant: {
    portalTitle: 'Applicant Tracking Portal',
    roleLabel: 'Admission Applicant',
    scopeSummary: 'Track admission status, upload credentials, and view screening updates',
    allowsSelfSignup: true,
  },
  student: {
    portalTitle: 'Student Academic Portal',
    roleLabel: 'Nursing Student',
    scopeSummary: 'Semester courses, clinical logbook entries, exam results, and fee ledger',
    allowsSelfSignup: true,
  },
  parent: {
    portalTitle: 'Parent & Guardian Portal',
    roleLabel: 'Parent / Guardian',
    scopeSummary: 'Monitor ward academic progress, clinical attendance, and tuition status',
    allowsSelfSignup: true,
  },
  alumni: {
    portalTitle: 'Alumni Global Network',
    roleLabel: 'Alumni Member',
    scopeSummary: 'Official transcript verification, licensing clearance, and mentorship',
    allowsSelfSignup: true,
  },
  clinical_instructor: {
    portalTitle: 'Clinical Instructor Portal',
    roleLabel: 'Clinical Instructor',
    scopeSummary: 'Hospital ward rosters, student bedside log verification, and OSCE grading',
    allowsSelfSignup: false,
  },
  lecturer: {
    portalTitle: 'Faculty & Lecturer Portal',
    roleLabel: 'Faculty / Lecturer',
    scopeSummary: 'Assigned collegiate courses, Continuous Assessment grading, and syllabi',
    allowsSelfSignup: false,
  },
  examination_officer: {
    portalTitle: 'Examination Board Portal',
    roleLabel: 'Examination Officer',
    scopeSummary: 'Senate grade moderation, CGPA audits, and licensing clearance',
    allowsSelfSignup: false,
  },
  admissions_officer: {
    portalTitle: 'Admissions Directorate Portal',
    roleLabel: 'Admissions Officer',
    scopeSummary: 'Candidate screening, interview scheduling, and admission offer letters',
    allowsSelfSignup: false,
  },
  finance_officer: {
    portalTitle: 'Bursary & Tuition Portal',
    roleLabel: 'Bursar / Finance Officer',
    scopeSummary: 'Student invoices, payment verification, official receipts, and clearances',
    allowsSelfSignup: false,
  },
  librarian: {
    portalTitle: 'Medical Librarian Portal',
    roleLabel: 'Medical Librarian',
    scopeSummary: 'Catalogue holdings, physical book circulation, and clinical journal access',
    allowsSelfSignup: false,
  },
  student_affairs: {
    portalTitle: 'Student Affairs & Housing Portal',
    roleLabel: 'Student Affairs Officer',
    scopeSummary: 'Hostel room allocations, clinical immunization compliance, and welfare',
    allowsSelfSignup: false,
  },
  admin: {
    portalTitle: 'Provost & Central CMS',
    roleLabel: 'Provost / Super Admin',
    scopeSummary: 'Institution branding, website CMS, user directory, and governance',
    allowsSelfSignup: false,
  },
};

const TEST_ACCOUNTS: Array<{
  role: Exclude<UserRole, 'public'>;
  label: string;
  name: string;
  email: string;
}> = [
  {
    role: 'admin',
    label: 'Provost & Central CMS',
    name: 'Administrator (Google SSO)',
    email: BOOTSTRAP_ADMIN_EMAIL,
  },
  {
    role: 'admissions_officer',
    label: 'Admissions Officer',
    name: 'Mrs. Beatrice Lawson',
    email: 'admissions@fortunecollege.edu.ng',
  },
  {
    role: 'examination_officer',
    label: 'Examination Officer',
    name: 'Dr. Kingsley Obi',
    email: 'exams@fortunecollege.edu.ng',
  },
  {
    role: 'finance_officer',
    label: 'Bursar / Finance',
    name: 'Mr. Rowland Mensah',
    email: 'bursar@fortunecollege.edu.ng',
  },
  {
    role: 'librarian',
    label: 'Medical Librarian',
    name: 'Mrs. Deborah Adeyemi',
    email: 'librarian@fortunecollege.edu.ng',
  },
  {
    role: 'student_affairs',
    label: 'Student Affairs',
    name: 'Dr. Tunde Bakare',
    email: 'affairs@fortunecollege.edu.ng',
  },
  {
    role: 'lecturer',
    label: 'Faculty / Lecturer',
    name: 'Dr. Samuel Thorne',
    email: 'lecturer@fortunecollege.edu.ng',
  },
  {
    role: 'clinical_instructor',
    label: 'Clinical Instructor',
    name: 'Dr. Linda Morris',
    email: 'clinical@fortunecollege.edu.ng',
  },
  {
    role: 'student',
    label: 'Nursing Student',
    name: 'Sarah Jenkins',
    email: 'student@fortunecollege.edu.ng',
  },
  {
    role: 'applicant',
    label: 'Admission Applicant',
    name: 'David Adebayo',
    email: 'applicant@fortunecollege.edu.ng',
  },
  {
    role: 'parent',
    label: 'Parent / Guardian',
    name: 'Chief & Mrs. Jenkins',
    email: 'parent@fortunecollege.edu.ng',
  },
  {
    role: 'alumni',
    label: 'Alumni Member',
    name: 'Nurse Chinelo Okafor',
    email: 'alumni@fortunecollege.edu.ng',
  },
];

export const AuthModal: React.FC<AuthModalProps> = ({
  isOpen,
  onClose,
  onAuthenticated,
  targetRole,
  currentUser,
}) => {
  const [mode, setMode] = useState<AuthTab>('signin');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<UserRole>('applicant');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [infoMessage, setInfoMessage] = useState<string | null>(null);
  const [showRoleDirectory, setShowRoleDirectory] = useState(false);

  const activePortalMeta =
    targetRole && targetRole !== 'public' ? PORTAL_ROLE_DETAILS[targetRole] : null;

  useEffect(() => {
    if (!isOpen) return;
    setError(null);
    setInfoMessage(null);
    setMode('signin');
    setPassword('');

    if (targetRole && SELF_SIGNUP_ROLES.includes(targetRole)) {
      setRole(targetRole);
    } else {
      setRole('applicant');
    }

    setShowRoleDirectory(false);
  }, [isOpen, targetRole]);

  if (!isOpen) return null;

  const resetFeedback = () => {
    setError(null);
    setInfoMessage(null);
  };

  const handleGoogleSignIn = async () => {
    resetFeedback();
    setLoading(true);
    const preferred = targetRole && SELF_SIGNUP_ROLES.includes(targetRole) ? targetRole : role;
    const res = await FirebaseService.auth.signInWithGoogle(preferred);
    setLoading(false);

    if (res.error || !res.user) {
      setError(res.error || 'Google Sign-In did not complete.');
      return;
    }

    onAuthenticated(res.user);
    onClose();
  };

  const handlePasswordSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    resetFeedback();
    setLoading(true);
    const res = await FirebaseService.auth.signInWithPassword({
      email: email.trim(),
      password,
    });
    setLoading(false);

    if (res.needsVerification) {
      setMode('verify-email');
      setInfoMessage(
        'Your Firebase account exists, but your email address is not verified yet. Check your inbox for the verification link and click Confirm below.'
      );
      return;
    }

    if (res.error || !res.user) {
      setError(res.error || 'Unable to sign in. Please verify your email and password.');
      return;
    }

    onAuthenticated(res.user);
    onClose();
  };

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault();
    resetFeedback();
    if (password.length < 6) {
      setError('Password must be at least 6 characters long.');
      return;
    }

    setLoading(true);
    const res = await FirebaseService.auth.signUp({
      name: name.trim() || email.split('@')[0],
      email: email.trim(),
      password,
      role,
    });
    setLoading(false);

    if (res.error) {
      setError(res.error);
      return;
    }

    if (res.requireEmailVerification) {
      setMode('verify-email');
      setInfoMessage(
        'Verification email sent via Firebase Authentication. Open the verification link in your inbox, then click "Confirm Verification & Continue".'
      );
      return;
    }

    if (res.user) {
      onAuthenticated(res.user);
      onClose();
    }
  };

  const handleConfirmVerification = async () => {
    resetFeedback();
    setLoading(true);
    const res = await FirebaseService.auth.verifyEmail({
      name: name.trim() || undefined,
      role,
    });
    setLoading(false);

    if (res.error || !res.user) {
      setError(res.error || 'Email is not verified yet.');
      return;
    }

    onAuthenticated(res.user);
    onClose();
  };

  const handleResendVerification = async () => {
    resetFeedback();
    setLoading(true);
    const res = await FirebaseService.auth.resendVerificationEmail();
    setLoading(false);
    if (res.error) {
      setError(res.error);
    } else {
      setInfoMessage('A fresh verification link has been dispatched to your inbox.');
    }
  };

  const handleResetPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    resetFeedback();
    setLoading(true);
    const res = await FirebaseService.auth.sendPasswordReset(email);
    setLoading(false);
    if (res.error) {
      setError(res.error);
      return;
    }
    setInfoMessage('Password reset instructions have been sent to your email address.');
  };

  const targetedTestAccount =
    targetRole && targetRole !== 'public'
      ? TEST_ACCOUNTS.find((acct) => acct.role === targetRole) || null
      : null;

  const isSwitchingFromDifferentRole = Boolean(
    currentUser &&
      currentUser.role !== 'public' &&
      currentUser.isCloudAuthenticated &&
      targetRole &&
      targetRole !== 'public' &&
      currentUser.role !== targetRole
  );

  return (
    <div className="fixed inset-0 z-50 bg-black/65 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in">
      <div className="bg-white w-full max-w-lg max-h-[92vh] flex flex-col rounded-2xl shadow-2xl border border-[#E5EAF0] overflow-hidden">
        {/* Top Banner */}
        <div className="bg-[#0A2540] text-white px-6 py-4 flex items-start justify-between gap-4 shrink-0">
          <div className="min-w-0">
            <div className="flex items-center gap-1.5 text-[11px] font-bold text-[#00A8B5] uppercase tracking-wider">
              <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
              <span>
                {activePortalMeta
                  ? `${activePortalMeta.roleLabel} Access`
                  : 'Fortune College Firebase Identity'}
              </span>
            </div>
            <h3 className="font-bold text-lg mt-0.5 leading-snug">
              {activePortalMeta ? (
                activePortalMeta.portalTitle
              ) : (
                <>
                  {mode === 'signin' && 'Sign In to Institutional Account'}
                  {mode === 'signup' && 'Create Institutional Account'}
                  {mode === 'reset-password' && 'Reset Account Password'}
                  {mode === 'verify-email' && 'Verify Your Email Address'}
                </>
              )}
            </h3>
            {activePortalMeta && (
              <p className="text-[11px] text-slate-300 mt-1 leading-relaxed">
                {activePortalMeta.scopeSummary}
              </p>
            )}
          </div>
          <button
            onClick={onClose}
            aria-label="Close authentication dialog"
            className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-slate-300 hover:text-white transition-colors cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Mode Switch Tabs */}
        {(mode === 'signin' || mode === 'signup' || mode === 'reset-password') && (
          <div className="grid grid-cols-3 bg-slate-50 border-b border-[#E5EAF0] text-xs font-bold shrink-0">
            <button
              type="button"
              onClick={() => {
                resetFeedback();
                setMode('signin');
              }}
              className={`py-3 border-b-2 transition-colors cursor-pointer ${
                mode === 'signin'
                  ? 'border-[#00A8B5] text-[#0A2540] bg-white'
                  : 'border-transparent text-slate-500 hover:text-slate-800'
              }`}
            >
              Login
            </button>
            <button
              type="button"
              onClick={() => {
                resetFeedback();
                setMode('signup');
              }}
              className={`py-3 border-b-2 transition-colors cursor-pointer ${
                mode === 'signup'
                  ? 'border-[#00A8B5] text-[#0A2540] bg-white'
                  : 'border-transparent text-slate-500 hover:text-slate-800'
              }`}
            >
              Sign Up
            </button>
            <button
              type="button"
              onClick={() => {
                resetFeedback();
                setMode('reset-password');
              }}
              className={`py-3 border-b-2 transition-colors cursor-pointer ${
                mode === 'reset-password'
                  ? 'border-[#00A8B5] text-[#0A2540] bg-white'
                  : 'border-transparent text-slate-500 hover:text-slate-800'
              }`}
            >
              Reset Password
            </button>
          </div>
        )}

        <div className="p-6 space-y-4 text-xs overflow-y-auto">
          {/* Role Access Policy Context Banner */}
          {activePortalMeta && (mode === 'signin' || mode === 'signup') && (
            <div
              className={`p-3 rounded-xl border flex items-start gap-2.5 ${
                activePortalMeta.allowsSelfSignup
                  ? 'bg-teal-50/70 border-teal-200 text-[#0A2540]'
                  : 'bg-slate-50 border-slate-200 text-slate-700'
              }`}
            >
              {activePortalMeta.allowsSelfSignup ? (
                <UserPlus className="w-4 h-4 text-[#00A8B5] shrink-0 mt-0.5" />
              ) : (
                <Building2 className="w-4 h-4 text-[#0A2540] shrink-0 mt-0.5" />
              )}
              <div className="leading-relaxed">
                {activePortalMeta.allowsSelfSignup ? (
                  <span>
                    <strong>{activePortalMeta.roleLabel} Access:</strong> Continue with Google or
                    sign in / sign up with your email credentials.
                  </span>
                ) : (
                  <span>
                    <strong>Staff &amp; Executive Governance Portal:</strong> Sign in with Google as{' '}
                    <code className="font-mono font-bold text-[#0A2540]">
                      {BOOTSTRAP_ADMIN_EMAIL}
                    </code>{' '}
                    to unlock all 12 portals &amp; Central CMS, or sign in with your provisioned staff email.
                  </span>
                )}
                {isSwitchingFromDifferentRole && currentUser && (
                  <span className="block mt-1 text-[11px] text-slate-500">
                    Currently signed in as <strong>{currentUser.name}</strong> (
                    {currentUser.role.replace('_', ' ')}). Authenticate below to switch dashboards.
                  </span>
                )}
              </div>
            </div>
          )}

          {error && (
            <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 flex items-start gap-2">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          {infoMessage && (
            <div className="p-3 rounded-xl bg-teal-50 border border-teal-200 text-teal-800 flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-[#00A8B5]" />
              <span>{infoMessage}</span>
            </div>
          )}

          {/* Primary Google SSO Button */}
          {(mode === 'signin' || mode === 'signup') && (
            <div className="space-y-2">
              <button
                type="button"
                disabled={loading}
                onClick={() => void handleGoogleSignIn()}
                className="w-full px-4 py-2.5 rounded-xl bg-[#0A2540] hover:bg-[#13365c] disabled:opacity-60 text-white font-bold flex items-center justify-center gap-2.5 shadow-xs transition-all cursor-pointer"
              >
                <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                  <path
                    fill="#EA4335"
                    d="M12 5.04c1.64 0 3.12.56 4.28 1.66l3.2-3.2C17.52 1.68 14.96.6 12 .6 7.36.6 3.36 3.28 1.44 7.16l3.72 2.88C6.04 7.16 8.76 5.04 12 5.04z"
                  />
                  <path
                    fill="#4285F4"
                    d="M23.4 12.28c0-.84-.08-1.64-.2-2.4H12v4.56h6.44c-.28 1.48-1.12 2.72-2.4 3.56l3.72 2.88c2.16-2 3.64-4.96 3.64-8.6z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M5.16 14.04A6.9 6.9 0 0 1 4.8 12c0-.72.12-1.4.36-2.04L1.44 7.08A11.35 11.35 0 0 0 .6 12c0 1.84.44 3.56 1.24 5.08l3.32-3.04z"
                  />
                  <path
                    fill="#34A853"
                    d="M12 23.4c3.24 0 5.96-1.08 7.96-2.92l-3.72-2.88c-1.08.72-2.44 1.16-4.24 1.16-3.24 0-5.96-2.16-6.92-5.08l-3.72 2.88C3.28 20.68 7.32 23.4 12 23.4z"
                  />
                </svg>
                <span>{loading ? 'Connecting to Google...' : 'Continue with Google'}</span>
              </button>
              <div className="flex items-center gap-3 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                <span className="flex-1 h-px bg-slate-200" />
                <span>or with email &amp; password</span>
                <span className="flex-1 h-px bg-slate-200" />
              </div>
            </div>
          )}

          {/* SIGN IN FORM */}
          {mode === 'signin' && (
            <>
              <form onSubmit={handlePasswordSignIn} className="space-y-3.5">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Email Address</label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder={targetedTestAccount?.email || 'you@fortunecollege.edu.ng'}
                      className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 focus:outline-hidden focus:border-[#00A8B5]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Password</label>
                  <div className="relative">
                    <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                    <input
                      type="password"
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••"
                      className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 focus:outline-hidden focus:border-[#00A8B5]"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-[#00A8B5] hover:bg-[#00929e] disabled:opacity-60 text-white font-bold py-2.5 rounded-xl flex items-center justify-center gap-1.5 shadow-xs transition-all cursor-pointer"
                >
                  <span>
                    {loading
                      ? 'Signing In...'
                      : activePortalMeta
                      ? `Sign In to ${activePortalMeta.portalTitle}`
                      : 'Sign In to Dashboard'}
                  </span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>

              {/* Direct Sign-Up Prompt for Self-Service Roles */}
              {(!activePortalMeta || activePortalMeta.allowsSelfSignup) && (
                <div className="flex items-center justify-between px-3 py-2 rounded-xl bg-slate-50 border border-slate-200/80 text-[11px]">
                  <span className="text-slate-600">
                    {activePortalMeta
                      ? `Need a new ${activePortalMeta.roleLabel} account?`
                      : 'Applicant, Student, Parent or Alumni without an account?'}
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      resetFeedback();
                      if (targetRole && SELF_SIGNUP_ROLES.includes(targetRole)) {
                        setRole(targetRole);
                      }
                      setMode('signup');
                    }}
                    className="font-bold text-[#00A8B5] hover:underline cursor-pointer shrink-0 ml-2"
                  >
                    Sign Up →
                  </button>
                </div>
              )}

              {/* Firebase Role & Email Directory Helper */}
              <div className="rounded-xl border border-slate-200 bg-slate-50/80 overflow-hidden">
                <div className="px-3.5 py-2.5 flex items-center justify-between gap-2">
                  <div>
                    <span className="font-bold text-[#0A2540] block">
                      Firebase Roles &amp; Institutional Directory
                    </span>
                    <span className="text-[11px] text-slate-500">
                      Google Admin:{' '}
                      <code className="font-mono font-semibold text-[#0A2540]">
                        {BOOTSTRAP_ADMIN_EMAIL}
                      </code>
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setShowRoleDirectory(!showRoleDirectory)}
                    className="text-[11px] font-semibold text-[#00A8B5] hover:underline cursor-pointer shrink-0"
                  >
                    {showRoleDirectory ? 'Hide Roles' : 'View All 12 Roles'}
                  </button>
                </div>

                {showRoleDirectory && (
                  <div className="px-3 pb-3 pt-1.5 grid grid-cols-1 sm:grid-cols-2 gap-1.5 max-h-48 overflow-y-auto border-t border-slate-200/70">
                    {TEST_ACCOUNTS.map((acct) => (
                      <button
                        key={acct.role}
                        type="button"
                        onClick={() => {
                          resetFeedback();
                          setEmail(acct.email);
                        }}
                        className="bg-white border border-slate-200 hover:border-[#00A8B5] rounded-lg p-2 text-left transition-colors cursor-pointer"
                      >
                        <span className="block font-bold text-[#0A2540] truncate text-[11px]">
                          {acct.label}
                        </span>
                        <span className="block text-[10px] font-mono text-slate-500 truncate">
                          {acct.email}
                        </span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </>
          )}

          {/* SIGN UP FORM */}
          {mode === 'signup' && (
            <>
              {activePortalMeta && !activePortalMeta.allowsSelfSignup && (
                <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 space-y-1.5">
                  <div className="font-bold">
                    {activePortalMeta.roleLabel} Accounts Require Administrative Provisioning
                  </div>
                  <p className="text-[11px] leading-relaxed">
                    Faculty, clinical preceptor, bursary, library, and governance roles cannot be
                    self-assigned during public registration. Sign in with Google as{' '}
                    <code className="font-mono font-semibold">{BOOTSTRAP_ADMIN_EMAIL}</code> for full
                    access, or register below as an Applicant, Student, Parent, or Alumni member.
                  </p>
                </div>
              )}

              <form onSubmit={handleSignUp} className="space-y-3.5">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Full Name</label>
                  <div className="relative">
                    <UserIcon className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Nurse Grace Okon"
                      className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 focus:outline-hidden focus:border-[#00A8B5]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Email Address</label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@email.com"
                      className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 focus:outline-hidden focus:border-[#00A8B5]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">
                      Password (min 6 chars)
                    </label>
                    <input
                      type="password"
                      required
                      minLength={6}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••"
                      className="w-full px-3 py-2 rounded-xl border border-slate-200 focus:outline-hidden focus:border-[#00A8B5]"
                    />
                  </div>
                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">Portal Role</label>
                    <select
                      value={role}
                      onChange={(e) => setRole(e.target.value as UserRole)}
                      className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white font-semibold focus:outline-hidden focus:border-[#00A8B5]"
                    >
                      <option value="applicant">Admission Applicant</option>
                      <option value="student">Nursing Student</option>
                      <option value="parent">Parent / Guardian</option>
                      <option value="alumni">Alumni Member</option>
                    </select>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-[#00A8B5] hover:bg-[#00929e] disabled:opacity-60 text-white font-bold py-2.5 rounded-xl flex items-center justify-center gap-1.5 shadow-xs transition-all cursor-pointer"
                >
                  <span>
                    {loading
                      ? 'Creating Account...'
                      : `Sign Up & Open ${
                          PORTAL_ROLE_DETAILS[role as Exclude<UserRole, 'public'>]?.roleLabel ||
                          'Portal'
                        } Dashboard`}
                  </span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            </>
          )}

          {/* PASSWORD RESET REQUEST */}
          {mode === 'reset-password' && (
            <form onSubmit={handleResetPassword} className="space-y-3.5">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Email Address</label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@fortunecollege.edu.ng"
                    className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 focus:outline-hidden focus:border-[#00A8B5]"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-[#0A2540] hover:bg-[#13365c] disabled:opacity-60 text-white font-bold py-2.5 rounded-xl flex items-center justify-center gap-1.5 transition-all cursor-pointer"
              >
                <KeyRound className="w-4 h-4 text-[#00A8B5]" />
                <span>{loading ? 'Sending Reset Link...' : 'Send Password Reset Email'}</span>
              </button>
            </form>
          )}

          {/* VERIFY EMAIL LINK */}
          {mode === 'verify-email' && (
            <div className="space-y-3.5">
              <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-700 leading-relaxed">
                A verification email was sent to <strong>{email}</strong>. Open the link in your
                email inbox to activate your account, then confirm below.
              </div>

              <button
                type="button"
                onClick={() => void handleConfirmVerification()}
                disabled={loading}
                className="w-full bg-[#00A8B5] hover:bg-[#00929e] disabled:opacity-60 text-white font-bold py-2.5 rounded-xl cursor-pointer"
              >
                {loading ? 'Checking Verification...' : 'Confirm Verification & Continue'}
              </button>

              <div className="flex items-center justify-between pt-1">
                <button
                  type="button"
                  onClick={() => void handleResendVerification()}
                  disabled={loading}
                  className="text-[#00A8B5] hover:underline font-semibold flex items-center gap-1 cursor-pointer"
                >
                  <RefreshCw className="w-3 h-3" />
                  <span>Resend Verification Email</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    resetFeedback();
                    setMode('signin');
                  }}
                  className="text-slate-500 hover:text-slate-800 cursor-pointer"
                >
                  Back to Login
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
