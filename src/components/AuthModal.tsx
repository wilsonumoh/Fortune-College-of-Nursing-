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
import { InsForgeService } from '../services/insforge';
import { User, UserRole } from '../types';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAuthenticated: (user: User) => void;
  targetRole?: UserRole | null;
  currentUser?: User;
}

type AuthTab = 'signin' | 'signup' | 'otp' | 'verify-email' | 'verify-otp';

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
  password: string;
}> = [
  {
    role: 'admin',
    label: 'Provost & Central CMS',
    name: 'Prof. Arthur Vance',
    email: 'admin@fortunecollege.edu.ng',
    password: 'Fortune@2026',
  },
  {
    role: 'admissions_officer',
    label: 'Admissions Officer',
    name: 'Mrs. Beatrice Lawson',
    email: 'admissions@fortunecollege.edu.ng',
    password: 'Fortune@2026',
  },
  {
    role: 'examination_officer',
    label: 'Examination Officer',
    name: 'Dr. Kingsley Obi',
    email: 'exams@fortunecollege.edu.ng',
    password: 'Fortune@2026',
  },
  {
    role: 'finance_officer',
    label: 'Bursar / Finance',
    name: 'Mr. Rowland Mensah',
    email: 'bursar@fortunecollege.edu.ng',
    password: 'Fortune@2026',
  },
  {
    role: 'librarian',
    label: 'Medical Librarian',
    name: 'Mrs. Deborah Adeyemi',
    email: 'librarian@fortunecollege.edu.ng',
    password: 'Fortune@2026',
  },
  {
    role: 'student_affairs',
    label: 'Student Affairs',
    name: 'Dr. Tunde Bakare',
    email: 'affairs@fortunecollege.edu.ng',
    password: 'Fortune@2026',
  },
  {
    role: 'lecturer',
    label: 'Faculty / Lecturer',
    name: 'Dr. Samuel Thorne',
    email: 'lecturer@fortunecollege.edu.ng',
    password: 'Fortune@2026',
  },
  {
    role: 'clinical_instructor',
    label: 'Clinical Instructor',
    name: 'Dr. Linda Morris',
    email: 'clinical@fortunecollege.edu.ng',
    password: 'Fortune@2026',
  },
  {
    role: 'student',
    label: 'Nursing Student',
    name: 'Sarah Jenkins',
    email: 'student@fortunecollege.edu.ng',
    password: 'Fortune@2026',
  },
  {
    role: 'applicant',
    label: 'Admission Applicant',
    name: 'David Adebayo',
    email: 'applicant@fortunecollege.edu.ng',
    password: 'Fortune@2026',
  },
  {
    role: 'parent',
    label: 'Parent / Guardian',
    name: 'Chief & Mrs. Jenkins',
    email: 'parent@fortunecollege.edu.ng',
    password: 'Fortune@2026',
  },
  {
    role: 'alumni',
    label: 'Alumni Member',
    name: 'Nurse Chinelo Okafor',
    email: 'alumni@fortunecollege.edu.ng',
    password: 'Fortune@2026',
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
  const [code, setCode] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [infoMessage, setInfoMessage] = useState<string | null>(null);
  const [showAllTestAccounts, setShowAllTestAccounts] = useState(false);

  const activePortalMeta =
    targetRole && targetRole !== 'public' ? PORTAL_ROLE_DETAILS[targetRole] : null;

  useEffect(() => {
    if (!isOpen) return;
    setError(null);
    setInfoMessage(null);
    setMode('signin');
    setPassword('');
    setCode('');

    if (targetRole && SELF_SIGNUP_ROLES.includes(targetRole)) {
      setRole(targetRole);
    } else {
      setRole('applicant');
    }

    setShowAllTestAccounts(!targetRole || targetRole === 'public');
  }, [isOpen, targetRole]);

  if (!isOpen) return null;

  const resetFeedback = () => {
    setError(null);
    setInfoMessage(null);
  };

  const signInCredentials = async (targetEmail: string, targetPassword: string) => {
    resetFeedback();
    setLoading(true);
    const res = await InsForgeService.auth.signInWithPassword({
      email: targetEmail.trim(),
      password: targetPassword,
    });
    setLoading(false);

    if (res.needsVerification) {
      setMode('verify-email');
      setInfoMessage('Please enter the 6-digit verification code sent to your email address.');
      return;
    }

    if (res.error || !res.user) {
      setError(res.error || 'Unable to sign in. Please verify your email and password.');
      return;
    }

    onAuthenticated(res.user);
    onClose();
  };

  const handlePasswordSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    await signInCredentials(email, password);
  };

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault();
    resetFeedback();
    if (password.length < 6) {
      setError('Password must be at least 6 characters long.');
      return;
    }

    setLoading(true);
    const res = await InsForgeService.auth.signUp({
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
      setInfoMessage('We sent a 6-digit verification code to your email. Enter it below to activate your account.');
      return;
    }

    if (res.user) {
      onAuthenticated(res.user);
      onClose();
    }
  };

  const handleVerifyEmailCode = async (e: React.FormEvent) => {
    e.preventDefault();
    resetFeedback();
    setLoading(true);
    const res = await InsForgeService.auth.verifyEmail({
      email: email.trim(),
      otp: code.trim(),
      name: name.trim() || undefined,
      role,
    });
    setLoading(false);

    if (res.error || !res.user) {
      setError(res.error || 'Verification failed. Please check the 6-digit code.');
      return;
    }

    onAuthenticated(res.user);
    onClose();
  };

  const handleResendCode = async () => {
    resetFeedback();
    setLoading(true);
    const res = await InsForgeService.auth.resendVerificationEmail(email.trim());
    setLoading(false);
    if (res.error) {
      setError(res.error);
    } else {
      setInfoMessage('A fresh 6-digit verification code has been sent to your inbox.');
    }
  };

  const handleRequestOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    resetFeedback();
    setLoading(true);
    const res = await InsForgeService.auth.signInWithOtp(email.trim());
    setLoading(false);
    if (res.error) {
      setError(res.error);
      return;
    }
    setMode('verify-otp');
    setInfoMessage('Check your email for a 6-digit one-time sign-in code (valid for 5 minutes).');
  };

  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    resetFeedback();
    setLoading(true);
    const res = await InsForgeService.auth.verifyOtp({
      email: email.trim(),
      otp: code.trim(),
      name: name.trim() || undefined,
    });
    setLoading(false);

    if (res.error || !res.user) {
      setError(res.error || 'Invalid or expired one-time code.');
      return;
    }

    onAuthenticated(res.user);
    onClose();
  };

  const handleOAuth = async (provider: 'google' | 'github') => {
    resetFeedback();
    setLoading(true);
    const res = await InsForgeService.auth.signInWithOAuth(provider);
    if (res.error) {
      setLoading(false);
      setError(res.error);
    }
  };

  const targetedTestAccount =
    targetRole && targetRole !== 'public'
      ? TEST_ACCOUNTS.find((acct) => acct.role === targetRole) || null
      : null;

  const isSwitchingFromDifferentRole =
    Boolean(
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
                  : 'Fortune College Identity Portal'}
              </span>
            </div>
            <h3 className="font-bold text-lg mt-0.5 leading-snug">
              {activePortalMeta ? (
                activePortalMeta.portalTitle
              ) : (
                <>
                  {mode === 'signin' && 'Sign In to Institutional Account'}
                  {mode === 'signup' && 'Create Institutional Account'}
                  {mode === 'otp' && 'Passwordless Email Code'}
                  {mode === 'verify-email' && 'Verify Your Email Address'}
                  {mode === 'verify-otp' && 'Enter One-Time Sign-In Code'}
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
        {(mode === 'signin' || mode === 'signup' || mode === 'otp') && (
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
                setMode('otp');
              }}
              className={`py-3 border-b-2 transition-colors cursor-pointer ${
                mode === 'otp'
                  ? 'border-[#00A8B5] text-[#0A2540] bg-white'
                  : 'border-transparent text-slate-500 hover:text-slate-800'
              }`}
            >
              Email Code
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
                    <strong>{activePortalMeta.roleLabel} Access:</strong> Sign in with your existing
                    credentials or switch to <strong>Sign Up</strong> to create a new{' '}
                    {activePortalMeta.roleLabel.toLowerCase()} account.
                  </span>
                ) : (
                  <span>
                    <strong>Official Staff &amp; Governance Portal:</strong> {activePortalMeta.roleLabel}{' '}
                    accounts are issued by the Office of the Provost. Sign in with your assigned{' '}
                    <code className="font-mono text-[#0A2540]">@fortunecollege.edu.ng</code> credentials.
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
                      ? 'Authenticating...'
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

              {/* Quick-Select Test Accounts Directory */}
              <div className="rounded-xl border border-slate-200 bg-slate-50/80 overflow-hidden">
                <div className="px-3.5 py-2.5 flex items-center justify-between gap-2">
                  <div>
                    <span className="font-bold text-[#0A2540] block">
                      {targetedTestAccount
                        ? `Test Credentials for ${targetedTestAccount.label}`
                        : 'Test Accounts Directory (All 12 Roles)'}
                    </span>
                    <span className="text-[11px] text-slate-500">
                      Password: <code className="font-mono font-semibold text-[#0A2540]">Fortune@2026</code>
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setShowAllTestAccounts(!showAllTestAccounts)}
                    className="text-[11px] font-semibold text-[#00A8B5] hover:underline cursor-pointer shrink-0"
                  >
                    {showAllTestAccounts
                      ? targetedTestAccount
                        ? 'Show Only Selected'
                        : 'Hide List'
                      : 'All 12 Roles'}
                  </button>
                </div>

                {/* Targeted Portal Test Account Highlight */}
                {targetedTestAccount && !showAllTestAccounts && (
                  <div className="px-3 pb-3 pt-1 border-t border-slate-200/70">
                    <div className="bg-white border border-[#00A8B5]/50 rounded-lg p-2.5 flex items-center justify-between gap-2 shadow-2xs">
                      <button
                        type="button"
                        disabled={loading}
                        onClick={() => {
                          resetFeedback();
                          setEmail(targetedTestAccount.email);
                          setPassword(targetedTestAccount.password);
                        }}
                        className="text-left min-w-0 flex-1 cursor-pointer"
                        title={`Autofill ${targetedTestAccount.email}`}
                      >
                        <span className="block font-bold text-[#0A2540] text-xs">
                          {targetedTestAccount.name} · {targetedTestAccount.label}
                        </span>
                        <span className="block text-[11px] font-mono text-slate-600 truncate">
                          {targetedTestAccount.email}
                        </span>
                      </button>
                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          type="button"
                          disabled={loading}
                          onClick={() => {
                            resetFeedback();
                            setEmail(targetedTestAccount.email);
                            setPassword(targetedTestAccount.password);
                          }}
                          className="px-2 py-1 rounded border border-slate-200 hover:border-[#00A8B5] text-slate-700 text-[10px] font-semibold transition-colors cursor-pointer"
                        >
                          Fill
                        </button>
                        <button
                          type="button"
                          disabled={loading}
                          onClick={() => {
                            setEmail(targetedTestAccount.email);
                            setPassword(targetedTestAccount.password);
                            void signInCredentials(
                              targetedTestAccount.email,
                              targetedTestAccount.password
                            );
                          }}
                          className="px-2.5 py-1 rounded bg-[#0A2540] hover:bg-[#00A8B5] text-white text-[10px] font-bold transition-colors cursor-pointer"
                        >
                          Login
                        </button>
                      </div>
                    </div>
                  </div>
                )}

                {showAllTestAccounts && (
                  <div className="px-3 pb-3 pt-1 grid grid-cols-1 sm:grid-cols-2 gap-1.5 max-h-52 overflow-y-auto border-t border-slate-200/70">
                    {TEST_ACCOUNTS.map((acct) => {
                      const isTarget = targetedTestAccount?.role === acct.role;
                      return (
                        <div
                          key={acct.role}
                          className={`bg-white border rounded-lg p-2 flex items-center justify-between gap-2 transition-colors ${
                            isTarget
                              ? 'border-[#00A8B5] ring-1 ring-[#00A8B5]/30'
                              : 'border-slate-200 hover:border-[#00A8B5]'
                          }`}
                        >
                          <button
                            type="button"
                            disabled={loading}
                            onClick={() => {
                              resetFeedback();
                              setEmail(acct.email);
                              setPassword(acct.password);
                            }}
                            className="text-left min-w-0 flex-1 cursor-pointer"
                            title={`Autofill ${acct.email}`}
                          >
                            <span className="block font-bold text-[#0A2540] truncate text-[11px]">
                              {acct.label}
                            </span>
                            <span className="block text-[10px] font-mono text-slate-500 truncate">
                              {acct.email}
                            </span>
                          </button>
                          <button
                            type="button"
                            disabled={loading}
                            onClick={() => {
                              setEmail(acct.email);
                              setPassword(acct.password);
                              void signInCredentials(acct.email, acct.password);
                            }}
                            className="shrink-0 px-2 py-1 rounded bg-[#0A2540] hover:bg-[#00A8B5] text-white text-[10px] font-bold transition-colors cursor-pointer"
                            title={`Sign in directly as ${acct.label}`}
                          >
                            Login
                          </button>
                        </div>
                      );
                    })}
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
                    self-assigned during public registration. If you already hold institutional
                    credentials, switch to <strong>Login</strong>; otherwise you may register below
                    as an Applicant, Nursing Student, Parent/Guardian, or Alumni member.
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
                          PORTAL_ROLE_DETAILS[role as Exclude<UserRole, 'public'>]?.roleLabel || 'Portal'
                        } Dashboard`}
                  </span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            </>
          )}

          {/* PASSWORDLESS OTP REQUEST */}
          {mode === 'otp' && (
            <form onSubmit={handleRequestOtp} className="space-y-3.5">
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
                <span>{loading ? 'Sending Code...' : 'Send 6-Digit Sign-In Code'}</span>
              </button>
            </form>
          )}

          {/* VERIFY EMAIL (6-digit code) */}
          {mode === 'verify-email' && (
            <form onSubmit={handleVerifyEmailCode} className="space-y-3.5">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  6-Digit Verification Code for {email}
                </label>
                <input
                  type="text"
                  required
                  maxLength={6}
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                  placeholder="123456"
                  className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-center font-mono text-base tracking-widest font-bold focus:outline-hidden focus:border-[#00A8B5]"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-[#00A8B5] hover:bg-[#00929e] disabled:opacity-60 text-white font-bold py-2.5 rounded-xl cursor-pointer"
              >
                {loading ? 'Verifying...' : 'Verify Email & Open Dashboard'}
              </button>

              <div className="flex items-center justify-between pt-1">
                <button
                  type="button"
                  onClick={handleResendCode}
                  disabled={loading}
                  className="text-[#00A8B5] hover:underline font-semibold flex items-center gap-1 cursor-pointer"
                >
                  <RefreshCw className="w-3 h-3" />
                  <span>Resend Code</span>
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
            </form>
          )}

          {/* VERIFY PASSWORDLESS OTP */}
          {mode === 'verify-otp' && (
            <form onSubmit={handleVerifyOtp} className="space-y-3.5">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  One-Time Code sent to {email}
                </label>
                <input
                  type="text"
                  required
                  maxLength={6}
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                  placeholder="123456"
                  className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-center font-mono text-base tracking-widest font-bold focus:outline-hidden focus:border-[#00A8B5]"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-[#00A8B5] hover:bg-[#00929e] disabled:opacity-60 text-white font-bold py-2.5 rounded-xl cursor-pointer"
              >
                {loading ? 'Signing In...' : 'Verify Code & Open Dashboard'}
              </button>

              <button
                type="button"
                onClick={() => {
                  resetFeedback();
                  setMode('otp');
                }}
                className="w-full text-center text-slate-500 hover:text-slate-800 cursor-pointer"
              >
                Use a different email
              </button>
            </form>
          )}

          {/* OAuth Providers (Google & GitHub) */}
          {(mode === 'signin' || mode === 'signup') && (
            <div className="pt-3 border-t border-slate-100 space-y-2.5">
              <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400 text-center">
                Or continue with Single Sign-On
              </div>
              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  disabled={loading}
                  onClick={() => handleOAuth('google')}
                  className="px-3 py-2 rounded-xl border border-slate-200 hover:bg-slate-50 font-semibold text-slate-700 flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  <span>Google</span>
                </button>
                <button
                  type="button"
                  disabled={loading}
                  onClick={() => handleOAuth('github')}
                  className="px-3 py-2 rounded-xl border border-slate-200 hover:bg-slate-50 font-semibold text-slate-700 flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  <span>GitHub</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
