import { useEffect, useState } from "react";
import { supabase } from "../lib/supabase";
import AdminDashboard from "./AdminDashboard";

// Contact Us page ka link. Apni website ke hisab se change kar lein.
const CONTACT_PATH = "/contact";

const TABS = [
  { id: "overview", label: "Overview" },
  { id: "company", label: "Company Details" },
  { id: "tax", label: "Tax & Renewal" },
  { id: "documents", label: "Documents" },
  { id: "profile", label: "Profile & Security" },
];

/* ---------------------------- helpers ---------------------------- */

function formatDate(value) {
  if (!value) return "Not added yet";
  const date = new Date(`${String(value).slice(0, 10)}T00:00:00`);
  if (Number.isNaN(date.getTime())) return "Not added yet";
  return date.toLocaleDateString(undefined, {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

function daysUntil(value) {
  if (!value) return null;
  const target = new Date(`${String(value).slice(0, 10)}T00:00:00`);
  if (Number.isNaN(target.getTime())) return null;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return Math.round((target - today) / 86400000);
}

function getDocumentGroup(doc) {
  const type = (doc.document_type || "").toLowerCase();
  const name = (doc.file_name || "").toLowerCase();

  if (type.includes("article") || name.includes("article")) {
    return "articles";
  }
  if (
    type.includes("ein") ||
    /\bein\b/.test(name) ||
    name.includes("ein-") ||
    name.includes("ein_")
  ) {
    return "ein";
  }
  return "other";
}

/* --------------------------- small pieces --------------------------- */

function DetailItem({ label, value, action }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4">
      <div className="flex items-start justify-between gap-2">
        <p className="text-sm text-slate-500">{label}</p>
        {action}
      </div>
      <p className="mt-1 break-words font-medium text-slate-900">
        {value || "Not added yet"}
      </p>
    </div>
  );
}

function Card({ title, subtitle, right, children }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
      {(title || right) && (
        <div className="mb-5 flex flex-wrap items-start justify-between gap-3">
          <div>
            {title && (
              <h2 className="text-xl font-semibold text-slate-900">{title}</h2>
            )}
            {subtitle && (
              <p className="mt-1 text-sm text-slate-600">{subtitle}</p>
            )}
          </div>
          {right}
        </div>
      )}
      {children}
    </div>
  );
}

function DueBadge({ date }) {
  const days = daysUntil(date);

  if (days === null) {
    return (
      <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">
        Date not added
      </span>
    );
  }

  if (days < 0) {
    return (
      <span className="rounded-full bg-red-100 px-3 py-1 text-xs font-semibold text-red-700">
        Overdue by {Math.abs(days)} day{Math.abs(days) === 1 ? "" : "s"}
      </span>
    );
  }

  if (days === 0) {
    return (
      <span className="rounded-full bg-red-100 px-3 py-1 text-xs font-semibold text-red-700">
        Due today
      </span>
    );
  }

  if (days <= 30) {
    return (
      <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-700">
        {days} day{days === 1 ? "" : "s"} left
      </span>
    );
  }

  return (
    <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700">
      {days} days left
    </span>
  );
}

function StatCard({ label, value, footer }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <p className="text-sm text-slate-500">{label}</p>
      <p className="mt-2 break-words text-xl font-bold text-slate-900">
        {value}
      </p>
      {footer && <div className="mt-3">{footer}</div>}
    </div>
  );
}

function ContactButton({ className = "" }) {
  return (
    <a
      href={CONTACT_PATH}
      className={`inline-flex items-center justify-center rounded-lg bg-orange-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-orange-700 ${className}`}
    >
      Contact Support
    </a>
  );
}

function NoProfileNotice() {
  return (
    <Card title="Your account is ready">
      <p className="text-slate-600">
        Your company details and documents will appear here after they are
        added to your account. If you think something is missing, please reach
        out to us.
      </p>
      <div className="mt-5">
        <ContactButton />
      </div>
    </Card>
  );
}

function DocumentRow({ document, busy, onOpen }) {
  return (
    <div className="flex flex-col gap-3 py-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="min-w-0">
        <p className="break-words font-medium text-slate-900">
          {document.file_name}
        </p>
        <p className="mt-1 text-sm text-slate-500">
          Added {formatDate(document.uploaded_at)}
        </p>
      </div>

      <div className="flex gap-3">
        <button
          type="button"
          onClick={() => onOpen(document)}
          disabled={busy}
          className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-50"
        >
          {busy ? "Opening..." : "View"}
        </button>

        <button
          type="button"
          onClick={() => onOpen(document, true)}
          disabled={busy}
          className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-800 disabled:opacity-50"
        >
          Download
        </button>
      </div>
    </div>
  );
}

function DocumentGroup({ title, documents, documentAction, onOpen, emptyText }) {
  return (
    <div>
      <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-500">
        {title}
      </h3>

      {documents.length === 0 ? (
        <div className="mt-3 rounded-xl border border-dashed border-slate-300 bg-slate-50 p-5 text-center text-sm text-slate-600">
          {emptyText}
        </div>
      ) : (
        <div className="mt-1 divide-y divide-slate-200">
          {documents.map((document) => (
            <DocumentRow
              key={document.id}
              document={document}
              busy={documentAction === document.id}
              onOpen={onOpen}
            />
          ))}
        </div>
      )}
    </div>
  );
}

/* ------------------------------ page ------------------------------ */

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [user, setUser] = useState(null);
  const [profile, setProfile] = useState(null);
  const [documents, setDocuments] = useState([]);
  const [isAdmin, setIsAdmin] = useState(false);

  const [loading, setLoading] = useState(false);
  const [checkingSession, setCheckingSession] = useState(true);
  const [loadingDashboard, setLoadingDashboard] = useState(false);
  const [documentAction, setDocumentAction] = useState("");

  const [recoveryMode, setRecoveryMode] = useState(false);
  const [newPassword, setNewPassword] = useState("");
  const [passwordUpdated, setPasswordUpdated] = useState(false);

  const [newEmail, setNewEmail] = useState("");
  const [currentPassword, setCurrentPassword] = useState("");
  const [accountNewPassword, setAccountNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [changingEmail, setChangingEmail] = useState(false);
  const [changingPassword, setChangingPassword] = useState(false);

  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [accountMessage, setAccountMessage] = useState("");
  const [activeTab, setActiveTab] = useState("overview");
  const [copied, setCopied] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const userId = user?.id;

  // Load saved session and listen for Supabase auth events
  useEffect(() => {
    let active = true;

    async function loadSession() {
      const { data, error } = await supabase.auth.getSession();

      if (!active) return;

      if (error) {
        setError(error.message);
      }

      setUser(data.session?.user ?? null);
      setCheckingSession(false);
    }

    loadSession();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event, session) => {
      if (!active) return;

      const nextUser = session?.user ?? null;

      setUser((currentUser) => {
        if (currentUser?.id === nextUser?.id && event !== "USER_UPDATED") {
          return currentUser;
        }

        return nextUser;
      });

      if (event === "PASSWORD_RECOVERY") {
        setRecoveryMode(true);
        setPasswordUpdated(false);
        setError("");
        setNotice("");
      }

      setCheckingSession(false);
    });

    return () => {
      active = false;
      subscription.unsubscribe();
    };
  }, []);

  // Load admin role or client dashboard data when the signed-in account changes
  useEffect(() => {
    let active = true;

    async function loadDashboard() {
      if (!userId) {
        setProfile(null);
        setDocuments([]);
        setIsAdmin(false);
        setLoadingDashboard(false);
        return;
      }

      setLoadingDashboard(true);
      setError("");

      try {
        const { data: adminResult, error: adminError } =
          await supabase.rpc("is_admin");

        if (adminError) throw adminError;
        if (!active) return;

        if (adminResult === true) {
          setIsAdmin(true);
          setProfile(null);
          setDocuments([]);
          return;
        }

        setIsAdmin(false);

        // select("*") use kiya hai taake naye columns (phone, registration_date,
        // tax_type waghera) add hotay hi khud dikhne lagein.
        const { data: clientProfile, error: profileError } = await supabase
          .from("client_profiles")
          .select("*")
          .eq("auth_user_id", userId)
          .maybeSingle();

        if (profileError) throw profileError;
        if (!active) return;

        setProfile(clientProfile);

        if (!clientProfile) {
          setDocuments([]);
          return;
        }

        const { data: clientDocuments, error: documentsError } =
          await supabase
            .from("client_documents")
            .select("*")
            .eq("client_id", clientProfile.id)
            .order("uploaded_at", { ascending: false });

        if (documentsError) throw documentsError;
        if (!active) return;

        setDocuments(clientDocuments ?? []);
      } catch (err) {
        if (active) {
          setError(err.message || "Could not load your dashboard.");
        }
      } finally {
        if (active) {
          setLoadingDashboard(false);
        }
      }
    }

    loadDashboard();

    return () => {
      active = false;
    };
  }, [userId]);

  async function handleLogin(event) {
    event.preventDefault();
    setError("");
    setNotice("");
    setLoading(true);

    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });

      if (error) throw error;

      setUser(data.user);
      setPassword("");
    } catch (err) {
      setError(err.message || "Login failed. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  async function handleForgotPassword() {
    setError("");
    setNotice("");

    if (!email.trim()) {
      setError("Please enter your email first.");
      return;
    }

    setLoading(true);

    try {
      const { error } = await supabase.auth.resetPasswordForEmail(
        email.trim(),
        {
          redirectTo: `${window.location.origin}/login`,
        }
      );

      if (error) throw error;

      setNotice(
        "If an account exists for this email, a password reset link has been sent. Please check your inbox."
      );
    } catch (err) {
      setError(err.message || "The reset email could not be sent.");
    } finally {
      setLoading(false);
    }
  }

  async function handleSetNewPassword(event) {
    event.preventDefault();
    setError("");
    setNotice("");

    if (newPassword.length < 8) {
      setError("The new password must be at least 8 characters long.");
      return;
    }

    setLoading(true);

    try {
      const { error } = await supabase.auth.updateUser({
        password: newPassword,
      });

      if (error) throw error;

      setPasswordUpdated(true);
      setNewPassword("");
      setNotice("Your password has been updated.");
    } catch (err) {
      setError(err.message || "The password could not be updated.");
    } finally {
      setLoading(false);
    }
  }

  async function handleChangeEmail(event) {
    event.preventDefault();
    setError("");
    setAccountMessage("");

    const trimmedEmail = newEmail.trim();

    if (!trimmedEmail) {
      setError("Please enter your new email address.");
      return;
    }

    if (trimmedEmail.toLowerCase() === user.email?.toLowerCase()) {
      setError("This is already your current email address.");
      return;
    }

    setChangingEmail(true);

    try {
      const { error } = await supabase.auth.updateUser(
        { email: trimmedEmail },
        {
          emailRedirectTo: `${window.location.origin}/login`,
        }
      );

      if (error) throw error;

      setNewEmail("");
      setAccountMessage(
        "Your email change request has been sent. Check your current and new email addresses for confirmation links."
      );
    } catch (err) {
      setError(err.message || "The email could not be changed.");
    } finally {
      setChangingEmail(false);
    }
  }

  async function handleChangePassword(event) {
    event.preventDefault();
    setError("");
    setAccountMessage("");

    if (!currentPassword) {
      setError("Please enter your current password.");
      return;
    }

    if (accountNewPassword.length < 8) {
      setError("The new password must be at least 8 characters long.");
      return;
    }

    if (accountNewPassword !== confirmPassword) {
      setError("The new password and confirmation do not match.");
      return;
    }

    setChangingPassword(true);

    try {
      // Verify the current password first
      const { error: verifyError } = await supabase.auth.signInWithPassword({
        email: user.email,
        password: currentPassword,
      });

      if (verifyError) {
        throw new Error("The current password is incorrect.");
      }

      const { error } = await supabase.auth.updateUser({
        password: accountNewPassword,
      });

      if (error) throw error;

      setCurrentPassword("");
      setAccountNewPassword("");
      setConfirmPassword("");
      setAccountMessage("Your password has been changed successfully.");
    } catch (err) {
      setError(err.message || "The password could not be changed.");
    } finally {
      setChangingPassword(false);
    }
  }

  async function handleLogout() {
    setError("");
    setLoading(true);

    try {
      const { error } = await supabase.auth.signOut();

      if (error) throw error;

      setUser(null);
      setProfile(null);
      setDocuments([]);
      setIsAdmin(false);
      setRecoveryMode(false);
      setActiveTab("overview");
      setMenuOpen(false);
    } catch (err) {
      setError(err.message || "Logout failed.");
    } finally {
      setLoading(false);
    }
  }

  async function openDocument(fileRecord, download = false) {
    const previewWindow = download
      ? null
      : window.open("about:blank", "_blank");

    if (!download && !previewWindow) {
      setError("Please allow pop-ups in your browser, then try again.");
      return;
    }

    if (previewWindow) {
      previewWindow.opener = null;
    }

    setDocumentAction(fileRecord.id);
    setError("");

    try {
      const options = download
        ? { download: fileRecord.file_name }
        : undefined;

      const { data, error } = await supabase.storage
        .from("client-documents")
        .createSignedUrl(fileRecord.storage_path, 60, options);

      if (error) throw error;

      if (download) {
        const link = window.document.createElement("a");
        link.href = data.signedUrl;
        link.download = fileRecord.file_name;
        link.rel = "noopener";
        window.document.body.appendChild(link);
        link.click();
        link.remove();
      } else if (previewWindow) {
        previewWindow.location.href = data.signedUrl;
      }
    } catch (err) {
      if (previewWindow) {
        previewWindow.close();
      }

      setError(err.message || "Document could not be opened.");
    } finally {
      setDocumentAction("");
    }
  }

  async function copyEin(value) {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setError("Could not copy the EIN number.");
    }
  }

  function changeTab(tabId) {
    setActiveTab(tabId);
    setMenuOpen(false);
    setError("");
    setAccountMessage("");
  }

  /* ------------------------- password recovery ------------------------- */

  if (recoveryMode) {
    return (
      <section className="flex min-h-[70vh] items-center justify-center bg-slate-50 px-4 py-12">
        <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-8 shadow-lg">
          <h1 className="mb-2 text-3xl font-bold text-slate-900">
            {passwordUpdated ? "Password Updated" : "Set New Password"}
          </h1>

          {error && (
            <p role="alert" className="my-4 rounded-lg bg-red-50 p-3 text-red-700">
              {error}
            </p>
          )}

          {notice && (
            <p role="status" className="my-4 rounded-lg bg-green-50 p-3 text-green-700">
              {notice}
            </p>
          )}

          {passwordUpdated ? (
            <button
              type="button"
              onClick={() => {
                setRecoveryMode(false);
                setNotice("");
              }}
              className="mt-4 w-full rounded-lg bg-slate-900 p-3 font-semibold text-white"
            >
              Continue to Dashboard
            </button>
          ) : (
            <form onSubmit={handleSetNewPassword} className="mt-6 space-y-4">
              <div>
                <label htmlFor="recovery-password" className="mb-1 block font-medium">
                  New Password
                </label>
                <input
                  id="recovery-password"
                  type="password"
                  autoComplete="new-password"
                  minLength={8}
                  required
                  value={newPassword}
                  onChange={(event) => setNewPassword(event.target.value)}
                  className="w-full rounded-lg border border-slate-300 p-3"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full rounded-lg bg-slate-900 p-3 font-semibold text-white disabled:opacity-50"
              >
                {loading ? "Updating..." : "Update Password"}
              </button>
            </form>
          )}
        </div>
      </section>
    );
  }

  if (checkingSession || loadingDashboard) {
    return (
      <section className="flex min-h-[70vh] items-center justify-center px-4 py-16">
        <p className="text-slate-600">
          {checkingSession ? "Checking your session..." : "Loading dashboard..."}
        </p>
      </section>
    );
  }

  if (user && isAdmin) {
    return <AdminDashboard user={user} onLogout={handleLogout} />;
  }

  /* ----------------------------- client area ----------------------------- */

  if (user) {
    const phone = profile?.phone_number || profile?.phone;
    const articleDocs = documents.filter((d) => getDocumentGroup(d) === "articles");
    const einDocs = documents.filter((d) => getDocumentGroup(d) === "ein");
    const otherDocs = documents.filter((d) => getDocumentGroup(d) === "other");

    return (
      <section className="min-h-[70vh] bg-slate-50 px-4 py-6 sm:py-10">
        <div className="mx-auto max-w-6xl">
          {/* Top bar */}
          <div className="mb-6 flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:flex-row sm:items-center sm:justify-between">
            <div className="min-w-0">
              <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">
                Client Dashboard
              </h1>
              <p className="mt-1 break-words text-sm text-slate-600">
                Welcome{profile?.full_name ? `, ${profile.full_name}` : ""} ·{" "}
                {user.email}
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <a
                href={CONTACT_PATH}
                className="rounded-lg border border-orange-600 px-5 py-3 text-sm font-semibold text-orange-600 transition hover:bg-orange-50"
              >
                Need Help? Contact Us
              </a>

              <button
                onClick={handleLogout}
                disabled={loading}
                className="rounded-lg bg-slate-900 px-5 py-3 text-sm font-semibold text-white hover:bg-slate-800 disabled:opacity-50"
              >
                {loading ? "Please wait..." : "Logout"}
              </button>
            </div>
          </div>

          <div className="flex flex-col gap-6 lg:flex-row">
            {/* Mobile: hamburger menu */}
            <div className="relative lg:hidden">
              <div className="flex items-center justify-between rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-sm">
                <span className="font-semibold text-slate-900">
                  {TABS.find((tab) => tab.id === activeTab)?.label}
                </span>

                <button
                  type="button"
                  onClick={() => setMenuOpen((open) => !open)}
                  aria-label={menuOpen ? "Close menu" : "Open menu"}
                  aria-expanded={menuOpen}
                  className="rounded-lg border border-slate-200 p-2 text-slate-900 hover:bg-slate-50"
                >
                  {menuOpen ? (
                    <svg
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                    >
                      <path d="M6 6l12 12M18 6L6 18" />
                    </svg>
                  ) : (
                    <svg
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                    >
                      <path d="M4 6h16M4 12h16M4 18h16" />
                    </svg>
                  )}
                </button>
              </div>

              {menuOpen && (
                <>
                  <button
                    type="button"
                    aria-label="Close menu"
                    onClick={() => setMenuOpen(false)}
                    className="fixed inset-0 z-20 cursor-default bg-slate-900/30"
                  />

                  <div className="absolute left-0 right-0 z-30 mt-2 space-y-1 rounded-2xl border border-slate-200 bg-white p-2 shadow-lg">
                    {TABS.map((tab) => {
                      const isActive = activeTab === tab.id;

                      return (
                        <button
                          key={tab.id}
                          type="button"
                          onClick={() => changeTab(tab.id)}
                          aria-current={isActive ? "page" : undefined}
                          className={`block w-full rounded-lg px-4 py-3 text-left text-sm font-semibold transition ${
                            isActive
                              ? "bg-slate-900 text-white"
                              : "text-slate-700 hover:bg-slate-100"
                          }`}
                        >
                          {tab.label}
                        </button>
                      );
                    })}
                  </div>
                </>
              )}
            </div>

            {/* Laptop: left sidebar */}
            <nav
              aria-label="Dashboard sections"
              className="hidden lg:block lg:w-64 lg:shrink-0 lg:self-start lg:rounded-2xl lg:border lg:border-slate-200 lg:bg-white lg:p-3 lg:shadow-sm"
            >
              <div className="flex flex-col gap-2">
                {TABS.map((tab) => {
                  const isActive = activeTab === tab.id;

                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => changeTab(tab.id)}
                      aria-current={isActive ? "page" : undefined}
                      className={`rounded-lg px-4 py-3 text-left text-sm font-semibold transition ${
                        isActive
                          ? "bg-slate-900 text-white shadow-sm"
                          : "text-slate-700 hover:bg-slate-100"
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>
            </nav>

            {/* Content */}
            <div className="min-w-0 flex-1 space-y-6">
              {error && (
                <p role="alert" className="rounded-lg bg-red-50 p-3 text-red-700">
                  {error}
                </p>
              )}

              {accountMessage && (
                <p role="status" className="rounded-lg bg-green-50 p-3 text-green-700">
                  {accountMessage}
                </p>
              )}

              {/* ------------------------- OVERVIEW ------------------------- */}
              {activeTab === "overview" && (
                <>
                  {!profile ? (
                    <NoProfileNotice />
                  ) : (
                    <>
                      <div className="rounded-2xl bg-slate-900 p-6 text-white shadow-sm sm:p-8">
                        <p className="text-sm text-slate-300">Your company</p>
                        <h2 className="mt-1 break-words text-2xl font-bold sm:text-3xl">
                          {profile.company_name || "Company name not added yet"}
                        </h2>
                        <div className="mt-4 flex flex-wrap items-center gap-3">
                          <span className="rounded-full bg-orange-600 px-3 py-1 text-xs font-semibold">
                            Status: {profile.company_status || "Not added yet"}
                          </span>
                          {profile.ein_number && (
                            <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-semibold">
                              EIN: {profile.ein_number}
                            </span>
                          )}
                        </div>
                      </div>

                      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                        <StatCard
                          label="LLC Renewal Date"
                          value={formatDate(profile.renewal_date)}
                          footer={<DueBadge date={profile.renewal_date} />}
                        />
                        <StatCard
                          label="Next Tax Filing"
                          value={formatDate(profile.tax_filing_date)}
                          footer={<DueBadge date={profile.tax_filing_date} />}
                        />
                        <StatCard
                          label="Documents"
                          value={`${documents.length} file${documents.length === 1 ? "" : "s"}`}
                          footer={
                            <button
                              type="button"
                              onClick={() => changeTab("documents")}
                              className="text-sm font-semibold text-orange-600 hover:text-orange-700"
                            >
                              View documents →
                            </button>
                          }
                        />
                      </div>

                      <Card title="Have a question?">
                        <p className="text-slate-600">
                          If you have any issue or question about your company,
                          renewal or taxes, send us a message and we will get
                          back to you.
                        </p>
                        <div className="mt-5">
                          <ContactButton />
                        </div>
                      </Card>
                    </>
                  )}
                </>
              )}

              {/* ------------------------- COMPANY ------------------------- */}
              {activeTab === "company" && (
                <>
                  {!profile ? (
                    <NoProfileNotice />
                  ) : (
                    <>
                      <Card
                        title="Company Details"
                        subtitle="Your complete company information."
                        right={
                          <span className="rounded-full bg-slate-100 px-3 py-1 text-sm text-slate-700">
                            Status: {profile.company_status || "Not added yet"}
                          </span>
                        }
                      >
                        <div className="grid gap-4 sm:grid-cols-2">
                          <DetailItem label="Company Name" value={profile.company_name} />
                          <DetailItem label="Owner Name" value={profile.full_name} />
                          <DetailItem label="Phone Number" value={phone} />
                          <DetailItem label="Login Email" value={user.email} />
                          <DetailItem
                            label="EIN Number"
                            value={profile.ein_number}
                            action={
                              profile.ein_number ? (
                                <button
                                  type="button"
                                  onClick={() => copyEin(profile.ein_number)}
                                  className="text-xs font-semibold text-orange-600 hover:text-orange-700"
                                >
                                  {copied ? "Copied" : "Copy"}
                                </button>
                              ) : null
                            }
                          />
                          <DetailItem
                            label="Registration Date"
                            value={formatDate(profile.registration_date)}
                          />
                          <DetailItem
                            label="State of Formation"
                            value={profile.state || profile.state_of_formation}
                          />
                          <DetailItem
                            label="Renewal Date"
                            value={formatDate(profile.renewal_date)}
                          />
                          <div className="sm:col-span-2">
                            <DetailItem
                              label="Company Address"
                              value={profile.company_address}
                            />
                          </div>
                        </div>
                      </Card>

                      <Card
                        title="Key Documents"
                        subtitle="Your Articles of Organization and EIN document."
                      >
                        <div className="space-y-6">
                          <DocumentGroup
                            title="Articles of Organization"
                            documents={articleDocs}
                            documentAction={documentAction}
                            onOpen={openDocument}
                            emptyText="Articles of Organization has not been added yet."
                          />
                          <DocumentGroup
                            title="EIN Document"
                            documents={einDocs}
                            documentAction={documentAction}
                            onOpen={openDocument}
                            emptyText="EIN document has not been added yet."
                          />
                        </div>
                      </Card>
                    </>
                  )}
                </>
              )}

              {/* --------------------------- TAX --------------------------- */}
              {activeTab === "tax" && (
                <>
                  {!profile ? (
                    <NoProfileNotice />
                  ) : (
                    <>
                      <Card
                        title="LLC Renewal"
                        subtitle="When your LLC needs to be renewed."
                        right={<DueBadge date={profile.renewal_date} />}
                      >
                        <div className="grid gap-4 sm:grid-cols-2">
                          <DetailItem
                            label="Renewal Date"
                            value={formatDate(profile.renewal_date)}
                          />
                          <DetailItem
                            label="Company Status"
                            value={profile.company_status}
                          />
                        </div>

                        {profile.renewal_notes && (
                          <div className="mt-4 rounded-xl bg-slate-50 p-4 text-sm text-slate-700">
                            <p className="mb-1 font-semibold text-slate-900">Note</p>
                            <p className="whitespace-pre-line">{profile.renewal_notes}</p>
                          </div>
                        )}
                      </Card>

                      <Card
                        title="Tax Details"
                        subtitle="Which tax you need to file and by when."
                        right={<DueBadge date={profile.tax_filing_date} />}
                      >
                        <div className="grid gap-4 sm:grid-cols-2">
                          <DetailItem
                            label="Tax Type to File"
                            value={profile.tax_type}
                          />
                          <DetailItem
                            label="Tax Filing Date"
                            value={formatDate(profile.tax_filing_date)}
                          />
                        </div>

                        {profile.tax_notes && (
                          <div className="mt-4 rounded-xl bg-slate-50 p-4 text-sm text-slate-700">
                            <p className="mb-1 font-semibold text-slate-900">Note</p>
                            <p className="whitespace-pre-line">{profile.tax_notes}</p>
                          </div>
                        )}
                      </Card>

                      <Card title="Questions about renewal or tax?">
                        <p className="text-slate-600">
                          Not sure what to file or when? Contact us and we will
                          guide you.
                        </p>
                        <div className="mt-5">
                          <ContactButton />
                        </div>
                      </Card>
                    </>
                  )}
                </>
              )}

              {/* ------------------------ DOCUMENTS ------------------------ */}
              {activeTab === "documents" && (
                <>
                  {!profile ? (
                    <NoProfileNotice />
                  ) : (
                    <Card
                      title="Documents"
                      subtitle="View or download documents shared with your account."
                    >
                      {documents.length === 0 ? (
                        <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50 p-8 text-center">
                          <p className="font-medium text-slate-700">
                            No documents available yet
                          </p>
                        </div>
                      ) : (
                        <div className="space-y-8">
                          <DocumentGroup
                            title="Articles of Organization"
                            documents={articleDocs}
                            documentAction={documentAction}
                            onOpen={openDocument}
                            emptyText="Not added yet."
                          />
                          <DocumentGroup
                            title="EIN Document"
                            documents={einDocs}
                            documentAction={documentAction}
                            onOpen={openDocument}
                            emptyText="Not added yet."
                          />
                          {otherDocs.length > 0 && (
                            <DocumentGroup
                              title="Other Documents"
                              documents={otherDocs}
                              documentAction={documentAction}
                              onOpen={openDocument}
                              emptyText="No other documents."
                            />
                          )}
                        </div>
                      )}
                    </Card>
                  )}
                </>
              )}

              {/* ------------------------- PROFILE ------------------------- */}
              {activeTab === "profile" && (
                <Card
                  title="Profile & Security"
                  subtitle={`Current login email: ${user.email}`}
                >
                  <div className="grid gap-8 md:grid-cols-2">
                    <form onSubmit={handleChangeEmail} className="space-y-4">
                      <h3 className="font-semibold text-slate-900">Change Email</h3>

                      <label className="block text-sm font-medium text-slate-700">
                        New Email
                        <input
                          type="email"
                          autoComplete="email"
                          required
                          value={newEmail}
                          onChange={(event) => setNewEmail(event.target.value)}
                          className="mt-1 w-full rounded-lg border border-slate-300 p-3"
                        />
                      </label>

                      <button
                        type="submit"
                        disabled={changingEmail}
                        className="rounded-lg bg-orange-600 px-5 py-3 font-semibold text-white hover:bg-orange-700 disabled:opacity-50"
                      >
                        {changingEmail ? "Sending..." : "Request Email Change"}
                      </button>
                    </form>

                    <form onSubmit={handleChangePassword} className="space-y-4">
                      <h3 className="font-semibold text-slate-900">Change Password</h3>

                      <label className="block text-sm font-medium text-slate-700">
                        Current Password
                        <input
                          type="password"
                          autoComplete="current-password"
                          required
                          value={currentPassword}
                          onChange={(event) => setCurrentPassword(event.target.value)}
                          className="mt-1 w-full rounded-lg border border-slate-300 p-3"
                        />
                      </label>

                      <label className="block text-sm font-medium text-slate-700">
                        New Password
                        <input
                          type="password"
                          autoComplete="new-password"
                          minLength={8}
                          required
                          value={accountNewPassword}
                          onChange={(event) => setAccountNewPassword(event.target.value)}
                          className="mt-1 w-full rounded-lg border border-slate-300 p-3"
                        />
                      </label>

                      <label className="block text-sm font-medium text-slate-700">
                        Confirm New Password
                        <input
                          type="password"
                          autoComplete="new-password"
                          minLength={8}
                          required
                          value={confirmPassword}
                          onChange={(event) => setConfirmPassword(event.target.value)}
                          className="mt-1 w-full rounded-lg border border-slate-300 p-3"
                        />
                      </label>

                      <button
                        type="submit"
                        disabled={changingPassword}
                        className="rounded-lg bg-slate-900 px-5 py-3 font-semibold text-white hover:bg-slate-800 disabled:opacity-50"
                      >
                        {changingPassword ? "Updating..." : "Change Password"}
                      </button>
                    </form>
                  </div>
                </Card>
              )}
            </div>
          </div>
        </div>
      </section>
    );
  }

  /* ------------------------------- login ------------------------------- */

  return (
    <section className="flex min-h-[70vh] items-center justify-center px-4 py-16">
      <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-8 text-slate-900 shadow-lg">
        <h1 className="mb-2 text-3xl font-bold">Client Login</h1>

        <p className="mb-6 text-slate-600">
          Sign in to your Ammar Ecommerce account.
        </p>

        {error && (
          <p role="alert" className="mb-4 rounded-lg bg-red-50 p-3 text-red-700">
            {error}
          </p>
        )}

        {notice && (
          <p role="status" className="mb-4 rounded-lg bg-green-50 p-3 text-green-700">
            {notice}
          </p>
        )}

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label htmlFor="email" className="mb-1 block font-medium">
              Email
            </label>
            <input
              id="email"
              type="email"
              autoComplete="username"
              required
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              className="w-full rounded-lg border border-slate-300 p-3"
            />
          </div>

          <div>
            <label htmlFor="password" className="mb-1 block font-medium">
              Password
            </label>
            <input
              id="password"
              type="password"
              autoComplete="current-password"
              required
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              className="w-full rounded-lg border border-slate-300 p-3"
            />
          </div>

          <div className="text-right">
            <button
              type="button"
              onClick={handleForgotPassword}
              disabled={loading}
              className="text-sm font-semibold text-orange-600 hover:text-orange-700 disabled:opacity-50"
            >
              {loading ? "Please wait..." : "Forgot password?"}
            </button>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-lg bg-slate-900 p-3 font-semibold text-white disabled:opacity-50"
          >
            {loading ? "Signing in..." : "Login"}
          </button>
        </form>
      </div>
    </section>
  );
}