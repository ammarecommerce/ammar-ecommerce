import { useEffect, useState } from "react";
import { supabase } from "../lib/supabase";
import AdminDashboard from "./AdminDashboard";

function DetailItem({ label, value }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4">
      <p className="text-sm text-slate-500">{label}</p>
      <p className="mt-1 break-words font-medium text-slate-900">
        {value || "Not added yet"}
      </p>
    </div>
  );
}

function formatDate(value) {
  if (!value) return "Not added yet";
  return new Date(`${value}T00:00:00`).toLocaleDateString();
}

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
  const [activeTab, setActiveTab] = useState("documents");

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
        if (
          currentUser?.id === nextUser?.id &&
          event !== "USER_UPDATED"
        ) {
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

        const { data: clientProfile, error: profileError } = await supabase
          .from("client_profiles")
          .select(
            "id, full_name, company_name, company_address, ein_number, company_status, renewal_date, tax_filing_date"
          )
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
            .select("id, file_name, storage_path, uploaded_at")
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
      setError(err.message || "Reset email nahi bheji ja saki.");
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
      setError(err.message || "Password update nahi ho saka.");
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
      setError(err.message || "Email change nahi ho saka.");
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
      setError(err.message || "Password change nahi ho saka.");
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

  // Password reset link opens this screen after Supabase verifies the email link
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

  if (user) {
    return (
      <section className="min-h-[70vh] bg-slate-50 px-4 py-12">
        <div className="mx-auto max-w-5xl">
          <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h1 className="text-3xl font-bold text-slate-900">
                Client Dashboard
              </h1>
              <p className="mt-2 text-slate-600">Welcome, {user.email}</p>
            </div>

            <button
              onClick={handleLogout}
              disabled={loading}
              className="rounded-lg bg-slate-900 px-5 py-3 font-semibold text-white disabled:opacity-50"
            >
              {loading ? "Please wait..." : "Logout"}
            </button>
          </div>

          {error && (
            <p role="alert" className="mb-6 rounded-lg bg-red-50 p-3 text-red-700">
              {error}
            </p>
          )}

          {accountMessage && (
            <p role="status" className="mb-6 rounded-lg bg-green-50 p-3 text-green-700">
              {accountMessage}
            </p>
          )}

          <section className="mb-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-xl font-semibold text-slate-900">
              Account Settings
            </h2>

            <p className="mt-2 text-sm text-slate-600">
              Current login email: <strong>{user.email}</strong>
            </p>

            <div className="mt-6 grid gap-8 md:grid-cols-2">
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
                  className="rounded-lg bg-orange-600 px-5 py-3 font-semibold text-white disabled:opacity-50"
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
                  className="rounded-lg bg-slate-900 px-5 py-3 font-semibold text-white disabled:opacity-50"
                >
                  {changingPassword ? "Updating..." : "Change Password"}
                </button>
              </form>
            </div>
          </section>

          {!profile ? (
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <h2 className="text-xl font-semibold text-slate-900">
                Your account is ready
              </h2>
              <p className="mt-2 text-slate-600">
                Your company details and documents will appear here after they
                are added to your account.
              </p>
            </div>
          ) : (
            <>
              <div className="mb-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                  <h2 className="text-xl font-semibold text-slate-900">
                    Company Details
                  </h2>

                  <span className="rounded-full bg-slate-100 px-3 py-1 text-sm text-slate-700">
                    Status: {profile.company_status || "Not added yet"}
                  </span>
                </div>

                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  <DetailItem label="Full Name" value={profile.full_name} />
                  <DetailItem label="Company Name" value={profile.company_name} />
                  <DetailItem
                    label="Company Address"
                    value={profile.company_address}
                  />
                  <DetailItem
                    label="Company EIN Number"
                    value={profile.ein_number}
                  />
                  <DetailItem
                    label="Company Renewal Date"
                    value={formatDate(profile.renewal_date)}
                  />
                  <DetailItem
                    label="Tax Filing Date"
                    value={formatDate(profile.tax_filing_date)}
                  />
                </div>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <h2 className="text-xl font-semibold text-slate-900">
                  Documents
                </h2>

                <p className="mt-2 text-slate-600">
                  View or download documents shared with your account.
                </p>

                {documents.length === 0 ? (
                  <div className="mt-5 rounded-xl border border-dashed border-slate-300 bg-slate-50 p-8 text-center">
                    <p className="font-medium text-slate-700">
                      No documents available yet
                    </p>
                  </div>
                ) : (
                  <div className="mt-5 divide-y divide-slate-200">
                    {documents.map((document) => (
                      <div
                        key={document.id}
                        className="flex flex-col gap-3 py-4 sm:flex-row sm:items-center sm:justify-between"
                      >
                        <div>
                          <p className="font-medium text-slate-900">
                            {document.file_name}
                          </p>
                          <p className="mt-1 text-sm text-slate-500">
                            Added {formatDate(document.uploaded_at?.slice(0, 10))}
                          </p>
                        </div>

                        <div className="flex gap-3">
                          <button
                            type="button"
                            onClick={() => openDocument(document)}
                            disabled={documentAction === document.id}
                            className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 disabled:opacity-50"
                          >
                            {documentAction === document.id ? "Opening..." : "View"}
                          </button>

                          <button
                            type="button"
                            onClick={() => openDocument(document, true)}
                            disabled={documentAction === document.id}
                            className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white disabled:opacity-50"
                          >
                            Download
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </>
          )}
        </div>
      </section>
    );
  }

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