import { useEffect, useRef, useState } from "react";
import { supabase } from "../lib/supabase";
import AdminDashboard from "./AdminDashboard";

// Configuration

const CONTACT_PATH = "/contact";
const SUPPORT_EMAIL = "services@ammarecommerce.com";

const TABS = [
  { id: "overview", label: "Overview" },
  { id: "company", label: "Company Details" },
  { id: "tax", label: "Tax & Renewal" },
  { id: "documents", label: "Documents" },
  { id: "profile", label: "Profile & Security" },
];

const INPUT_CLASS =
  "w-full min-w-0 rounded-lg border border-slate-300 bg-white p-3 text-sm text-slate-900 outline-none transition focus:border-[var(--orange)] focus:ring-2 focus:ring-orange-100 disabled:opacity-60";

const PRIMARY_BUTTON =
  "ae-btn-primary inline-flex items-center justify-center gap-2 rounded-lg px-5 py-3 text-sm font-bold cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed";

const NAVY_BUTTON =
  "ae-btn-navy inline-flex items-center justify-center gap-2 rounded-lg px-5 py-3 text-sm font-bold cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed";

const OUTLINE_BUTTON =
  "inline-flex items-center justify-center gap-2 rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed";

// Utility functions

function formatDate(value) {
  if (!value) return "Not added yet";

  const date = new Date(
    `${String(value).slice(0, 10)}T00:00:00`
  );

  if (Number.isNaN(date.getTime())) {
    return "Not added yet";
  }

  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

function daysUntil(value) {
  if (!value) return null;

  const date = new Date(
    `${String(value).slice(0, 10)}T00:00:00`
  );

  if (Number.isNaN(date.getTime())) return null;

  const today = new Date();

  const targetDay = Date.UTC(
    date.getFullYear(),
    date.getMonth(),
    date.getDate()
  );

  const currentDay = Date.UTC(
    today.getFullYear(),
    today.getMonth(),
    today.getDate()
  );

  return Math.round(
    (targetDay - currentDay) / 86400000
  );
}

function getDocumentGroup(doc) {
  const type = (doc.document_type || "").toLowerCase();
  const name = (doc.file_name || "").toLowerCase();

  if (
    type.includes("article") ||
    name.includes("article")
  ) {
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

function getErrorMessage(error, fallback) {
  const message = String(
    error?.message || ""
  ).toLowerCase();

  if (
    message.includes("failed to fetch") ||
    message.includes("network")
  ) {
    return "Unable to connect. Please check your internet connection and try again.";
  }

  if (
    message.includes("invalid login credentials")
  ) {
    return "Incorrect email or password. Please try again.";
  }

  if (message.includes("email not confirmed")) {
    return "Please confirm your email address before signing in.";
  }

  if (message.includes("rate limit")) {
    return "Too many requests. Please wait and try again.";
  }

  if (
    message.includes("same password") ||
    message.includes("different from the old password")
  ) {
    return "Please choose a password different from your current password.";
  }

  return fallback;
}

// Shared interface components

function AlertMessage({ message, success = false }) {
  if (!message) return null;

  return (
    <div
      role={success ? "status" : "alert"}
      className={`rounded-xl border p-3 text-sm leading-relaxed ${
        success
          ? "border-emerald-200 bg-emerald-50 text-emerald-800"
          : "border-red-200 bg-red-50 text-red-700"
      }`}
    >
      {message}
    </div>
  );
}

function LoadingScreen({ message }) {
  return (
    <section className="flex min-h-[70vh] items-center justify-center px-4 py-16">
      <div
        role="status"
        className="text-center"
      >
        <div className="mx-auto mb-4 h-9 w-9 animate-spin rounded-full border-4 border-orange-100 border-t-[var(--orange)] motion-reduce:animate-none" />

        <p className="text-sm font-medium ae-text-steel">
          {message}
        </p>
      </div>
    </section>
  );
}

function AuthShell({
  title,
  subtitle,
  children,
  recovery = false,
}) {
  return (
    <section
      className={`flex min-h-[70vh] items-center justify-center px-4 ${
        recovery ? "py-12" : "py-16"
      }`}
    >
      <div className="ae-fade-in w-full max-w-md rounded-2xl border ae-border-line bg-white p-8 shadow-lg">
        <div className="mb-6 text-center">
          <img
            src="/logo.png"
            alt="Ammar E-Commerce"
            className="mx-auto mb-5 h-16 w-auto object-contain"
          />

          <h1 className="ae-display mb-3 text-2xl ae-text-navy sm:text-3xl">
            {title}
          </h1>

          <p className="text-sm leading-relaxed ae-text-steel">
            {subtitle}
          </p>
        </div>

        {children}
      </div>
    </section>
  );
}

function PasswordField({
  id,
  label,
  value,
  onChange,
  autoComplete = "current-password",
  minLength,
  disabled = false,
}) {
  const [visible, setVisible] = useState(false);

  return (
    <div>
      <label
        htmlFor={id}
        className="mb-2 block text-sm font-semibold text-slate-700"
      >
        {label}
      </label>

      <div className="relative">
        <input
          id={id}
          type={visible ? "text" : "password"}
          autoComplete={autoComplete}
          value={value}
          onChange={(event) =>
            onChange(event.target.value)
          }
          minLength={minLength}
          disabled={disabled}
          required
          className={`${INPUT_CLASS} pr-16`}
          placeholder="Enter password"
        />

        <button
          type="button"
          onClick={() => setVisible((previous) => !previous)}
          aria-label={
            visible ? "Hide password" : "Show password"
          }
          aria-pressed={visible}
          className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer text-xs font-bold ae-text-navy"
        >
          {visible ? "Hide" : "Show"}
        </button>
      </div>
    </div>
  );
}

function DetailItem({ label, value, action }) {
  return (
    <div className="min-w-0 rounded-xl border ae-border-line bg-white p-4">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <p className="text-xs font-semibold ae-text-steel">
          {label}
        </p>

        {action}
      </div>

      <p className="mt-2 break-words text-sm font-semibold text-slate-900 [overflow-wrap:anywhere]">
        {value || "Not added yet"}
      </p>
    </div>
  );
}

function Card({ title, subtitle, right, children }) {
  return (
    <div className="min-w-0 rounded-2xl border ae-border-line bg-white p-5 shadow-sm sm:p-6">
      {(title || right) && (
        <div className="mb-5 flex flex-wrap items-start justify-between gap-3">
          <div className="min-w-0">
            {title && (
              <h2 className="text-xl font-bold ae-text-navy">
                {title}
              </h2>
            )}

            {subtitle && (
              <p className="mt-1 break-words text-sm ae-text-steel [overflow-wrap:anywhere]">
                {subtitle}
              </p>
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

  let label = "Date not added";
  let color = "bg-slate-100 text-slate-600";

  if (days !== null) {
    if (days < 0) {
      const passed = Math.abs(days);

      label = `Date passed ${passed} day${
        passed === 1 ? "" : "s"
      } ago`;

      color = "bg-red-100 text-red-700";
    } else if (days === 0) {
      label = "Due today";
      color = "bg-red-100 text-red-700";
    } else if (days <= 30) {
      label = `${days} day${
        days === 1 ? "" : "s"
      } left`;

      color = "bg-amber-100 text-amber-800";
    } else {
      label = `${days} days left`;
      color = "bg-emerald-100 text-emerald-800";
    }
  }

  return (
    <span
      className={`inline-flex rounded-full px-3 py-1.5 text-xs font-semibold ${color}`}
    >
      {label}
    </span>
  );
}

function StatCard({ label, value, footer }) {
  return (
    <div className="min-w-0 rounded-2xl border ae-border-line bg-white p-5 shadow-sm">
      <p className="text-sm ae-text-steel">
        {label}
      </p>

      <p className="mt-2 break-words text-xl font-bold ae-text-navy">
        {value}
      </p>

      {footer && (
        <div className="mt-3">{footer}</div>
      )}
    </div>
  );
}

function ContactButton() {
  return (
    <a
      href={CONTACT_PATH}
      className={PRIMARY_BUTTON}
    >
      Contact Support
    </a>
  );
}

function SupportCard({
  title = "Need assistance?",
  description = "Have a question about your business, documents or account? Our team is here to help.",
}) {
  return (
    <Card title={title}>
      <p className="text-sm leading-relaxed ae-text-steel">
        {description}
      </p>

      <div className="mt-5 flex flex-wrap items-center gap-3">
        <ContactButton />

        <a
          href={`mailto:${SUPPORT_EMAIL}`}
          className="break-all text-sm font-semibold ae-text-navy hover:underline"
        >
          {SUPPORT_EMAIL}
        </a>
      </div>
    </Card>
  );
}

function NoProfileNotice() {
  return (
    <Card title="Your account is ready">
      <p className="text-sm leading-relaxed ae-text-steel">
        Your company details and documents will appear
        here after they are added to your account.
        If you think something is missing, please
        contact our support team.
      </p>

      <div className="mt-5">
        <ContactButton />
      </div>
    </Card>
  );
}

// Document components

function DocumentRow({
  document,
  documentAction,
  onOpen,
}) {
  const busy = Boolean(documentAction);

  const opening =
    documentAction === `${document.id}-view`;

  const downloading =
    documentAction === `${document.id}-download`;

  return (
    <div className="flex min-w-0 flex-col gap-3 py-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex min-w-0 items-start gap-3">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[var(--navy-pale)] ae-text-navy">
          <svg
            width="21"
            height="21"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            aria-hidden="true"
          >
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z" />
            <path d="M14 2v6h6M8 13h8M8 17h8" />
          </svg>
        </div>

        <div className="min-w-0">
          <p className="break-words text-sm font-semibold text-slate-900 [overflow-wrap:anywhere]">
            {document.file_name || "Document"}
          </p>

          <p className="mt-1 text-xs ae-text-steel">
            Added: {formatDate(document.uploaded_at)}
          </p>
        </div>
      </div>

      <div className="flex flex-wrap gap-2 sm:shrink-0">
        <button
          type="button"
          onClick={() => onOpen(document)}
          disabled={busy}
          className={OUTLINE_BUTTON}
        >
          {opening ? "Opening..." : "View"}
        </button>

        <button
          type="button"
          onClick={() => onOpen(document, true)}
          disabled={busy}
          className={`${NAVY_BUTTON} px-4 py-2.5`}
        >
          {downloading ? "Preparing..." : "Download"}
        </button>
      </div>
    </div>
  );
}

function DocumentGroup({
  title,
  documents,
  documentAction,
  onOpen,
  emptyText,
}) {
  return (
    <div>
      <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
        <h3 className="text-sm font-bold ae-text-navy">
          {title}
        </h3>

        <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-600">
          {documents.length} file
          {documents.length === 1 ? "" : "s"}
        </span>
      </div>

      {documents.length === 0 ? (
        <div className="mt-3 rounded-xl border border-dashed border-slate-300 bg-slate-50 p-5 text-center text-sm ae-text-steel">
          {emptyText}
        </div>
      ) : (
        <div className="divide-y divide-slate-200">
          {documents.map((document) => (
            <DocumentRow
              key={document.id}
              document={document}
              documentAction={documentAction}
              onOpen={onOpen}
            />
          ))}
        </div>
      )}
    </div>
  );
}

function NotesBox({ notes }) {
  if (!notes) return null;

  return (
    <div className="mt-4 rounded-xl bg-slate-50 p-4 text-sm text-slate-700">
      <p className="mb-2 font-bold ae-text-navy">
        Additional Notes
      </p>

      <p className="whitespace-pre-wrap break-words leading-relaxed">
        {notes}
      </p>
    </div>
  );
}

// Profile and security settings

function ProfileSecurity({
  user,
  profile,
  isCurrentUser,
}) {
  const [newEmail, setNewEmail] = useState("");
  const [currentPassword, setCurrentPassword] =
    useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] =
    useState("");

  const [busy, setBusy] = useState("");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  async function handleChangeEmail(event) {
    event.preventDefault();

    if (busy) return;

    setError("");
    setNotice("");

    const trimmedEmail = newEmail.trim();

    if (
      trimmedEmail.toLowerCase() ===
      user.email?.toLowerCase()
    ) {
      setError(
        "This is already your current email address."
      );
      return;
    }

    setBusy("email");

    try {
      const { error } =
        await supabase.auth.updateUser(
          { email: trimmedEmail },
          {
            emailRedirectTo:
              `${window.location.origin}/login`,
          }
        );

      if (error) throw error;

      if (!isCurrentUser()) return;

      setNewEmail("");

      setNotice(
        "Your email change request has been submitted. Check your email addresses for any required confirmation links."
      );
    } catch (error) {
      setError(
        getErrorMessage(
          error,
          "Unable to change your email address. Please try again."
        )
      );
    } finally {
      setBusy("");
    }
  }

  async function handleChangePassword(event) {
    event.preventDefault();

    if (busy) return;

    setError("");
    setNotice("");

    if (newPassword.length < 8) {
      setError(
        "Your new password must contain at least 8 characters."
      );
      return;
    }

    if (newPassword !== confirmPassword) {
      setError("The new passwords do not match.");
      return;
    }

    if (newPassword === currentPassword) {
      setError(
        "Please choose a different new password."
      );
      return;
    }

    setBusy("password");

    try {
      const {
        data,
        error: verifyError,
      } = await supabase.auth.signInWithPassword({
        email: user.email,
        password: currentPassword,
      });

      if (verifyError) throw verifyError;

      if (
        data.user?.id !== user.id ||
        !isCurrentUser()
      ) {
        throw new Error("Session changed");
      }

      const { error } =
        await supabase.auth.updateUser({
          password: newPassword,
        });

      if (error) throw error;

      setNewPassword("");
      setConfirmPassword("");

      setNotice(
        "Your password has been changed successfully."
      );
    } catch (error) {
      setError(
        getErrorMessage(
          error,
          "Unable to change your password. Please try again."
        )
      );
    } finally {
      setCurrentPassword("");
      setBusy("");
    }
  }

  return (
    <div className="space-y-6">
      <Card
        title="Account Information"
        subtitle="View your registered account information."
      >
        <div className="grid gap-4 sm:grid-cols-2">
          <DetailItem
            label="Full Name"
            value={profile?.full_name}
          />

          <DetailItem
            label="Registered Email"
            value={user.email}
          />

          <DetailItem
            label="Phone Number"
            value={
              profile?.phone_number || profile?.phone
            }
          />

          <DetailItem
            label="Company Name"
            value={profile?.company_name}
          />
        </div>
      </Card>

      <AlertMessage message={error} />

      <AlertMessage
        message={notice}
        success
      />

      <Card
        title="Profile & Security"
        subtitle="Manage your email address and account password."
      >
        <div className="grid gap-8 md:grid-cols-2">
          <form
            onSubmit={handleChangeEmail}
            className="min-w-0 space-y-4"
          >
            <h3 className="font-bold ae-text-navy">
              Change Email
            </h3>

            <p className="text-xs leading-relaxed ae-text-steel">
              Email confirmation may be required before
              your new address becomes active.
            </p>

            <div>
              <label
                htmlFor="account-email"
                className="mb-2 block text-sm font-semibold text-slate-700"
              >
                New Email Address
              </label>

              <input
                id="account-email"
                type="email"
                autoComplete="email"
                required
                value={newEmail}
                disabled={Boolean(busy)}
                onChange={(event) =>
                  setNewEmail(event.target.value)
                }
                placeholder="Enter your new email"
                className={INPUT_CLASS}
              />
            </div>

            <button
              type="submit"
              disabled={Boolean(busy)}
              className={PRIMARY_BUTTON}
            >
              {busy === "email"
                ? "Submitting..."
                : "Request Email Change"}
            </button>
          </form>

          <form
            onSubmit={handleChangePassword}
            className="min-w-0 space-y-4"
          >
            <h3 className="font-bold ae-text-navy">
              Change Password
            </h3>

            <PasswordField
              id="current-password"
              label="Current Password"
              value={currentPassword}
              onChange={setCurrentPassword}
              disabled={Boolean(busy)}
            />

            <PasswordField
              id="account-new-password"
              label="New Password"
              value={newPassword}
              onChange={setNewPassword}
              autoComplete="new-password"
              minLength={8}
              disabled={Boolean(busy)}
            />

            <PasswordField
              id="account-confirm-password"
              label="Confirm New Password"
              value={confirmPassword}
              onChange={setConfirmPassword}
              autoComplete="new-password"
              minLength={8}
              disabled={Boolean(busy)}
            />

            <p className="text-xs ae-text-steel">
              Use at least 8 characters. A longer,
              unique password is recommended.
            </p>

            <button
              type="submit"
              disabled={Boolean(busy)}
              className={NAVY_BUTTON}
            >
              {busy === "password"
                ? "Updating..."
                : "Change Password"}
            </button>
          </form>
        </div>
      </Card>

      <SupportCard
        title="Account Support"
        description="If you need assistance updating your account information or accessing your dashboard, contact our support team."
      />
    </div>
  );
}

// Authenticated client dashboard

function ClientDashboard({
  user,
  profile,
  documents,
  onLogout,
  loggingOut,
  logoutError,
  sessionUserRef,
}) {
  const [activeTab, setActiveTab] =
    useState("overview");

  const [menuOpen, setMenuOpen] =
    useState(false);

  const [documentAction, setDocumentAction] =
    useState("");

  const [search, setSearch] = useState("");
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  const documentBusy = useRef(false);
  const copyTimer = useRef(null);

  const articleDocs = documents.filter(
    (doc) => getDocumentGroup(doc) === "articles"
  );

  const einDocs = documents.filter(
    (doc) => getDocumentGroup(doc) === "ein"
  );

  const filteredDocs = documents.filter((doc) => {
    const query = search.trim().toLowerCase();

    return `${doc.file_name || ""} ${
      doc.document_type || ""
    }`
      .toLowerCase()
      .includes(query);
  });

  const isCurrentUser = () =>
    sessionUserRef.current === user.id;

  useEffect(() => {
    return () => {
      clearTimeout(copyTimer.current);
    };
  }, []);

  function changeTab(tabId) {
    setActiveTab(tabId);
    setMenuOpen(false);
    setError("");
  }

  async function copyEin(value) {
    try {
      await navigator.clipboard.writeText(
        String(value)
      );

      setCopied(true);

      clearTimeout(copyTimer.current);

      copyTimer.current = setTimeout(() => {
        setCopied(false);
      }, 1800);
    } catch {
      setError("Unable to copy your EIN number.");
    }
  }

  async function openDocument(
    fileRecord,
    download = false
  ) {
    if (
      documentBusy.current ||
      !isCurrentUser()
    ) {
      return;
    }

    const document = documents.find(
      (doc) => doc.id === fileRecord.id
    );

    if (!document?.storage_path) {
      setError("This document is currently unavailable.");
      return;
    }

    setError("");

    const previewWindow = download
      ? null
      : window.open("about:blank", "_blank");

    if (!download && !previewWindow) {
      setError(
        "Please allow browser pop-ups to view your document."
      );
      return;
    }

    if (previewWindow) {
      previewWindow.opener = null;
    }

    documentBusy.current = true;

    setDocumentAction(
      `${document.id}-${download ? "download" : "view"}`
    );

    try {
      const { data, error } =
        await supabase.storage
          .from("client-documents")
          .createSignedUrl(
            document.storage_path,
            60,
            download
              ? {
                  download:
                    document.file_name || true,
                }
              : undefined
          );

      if (error) throw error;

      if (!data?.signedUrl || !isCurrentUser()) {
        throw new Error("Document unavailable");
      }

      if (download) {
        const link =
          window.document.createElement("a");

        link.href = data.signedUrl;

        link.download =
          document.file_name || "document";

        link.rel = "noopener noreferrer";

        window.document.body.appendChild(link);

        link.click();
        link.remove();
      } else if (
        previewWindow &&
        !previewWindow.closed
      ) {
        previewWindow.location.href =
          data.signedUrl;
      }
    } catch (error) {
      if (previewWindow) {
        previewWindow.close();
      }

      if (isCurrentUser()) {
        setError(
          getErrorMessage(
            error,
            "Unable to open this document. Please contact support if the issue continues."
          )
        );
      }
    } finally {
      documentBusy.current = false;
      setDocumentAction("");
    }
  }

  function renderNavigation() {
    return TABS.map((tab) => {
      const isActive = activeTab === tab.id;

      return (
        <button
          key={tab.id}
          type="button"
          onClick={() => changeTab(tab.id)}
          aria-current={
            isActive ? "page" : undefined
          }
          className={`w-full rounded-lg px-4 py-3 text-left text-sm font-semibold transition cursor-pointer ${
            isActive
              ? "ae-bg-navy text-white shadow-sm"
              : "text-slate-700 hover:bg-slate-100"
          }`}
        >
          {tab.label}
        </button>
      );
    });
  }

  return (
    <section className="min-h-[70vh] bg-slate-50 px-4 py-6 sm:py-10">
      <div className="mx-auto max-w-6xl">

        {/* Dashboard header */}

        <div className="mb-6 flex min-w-0 flex-col gap-4 rounded-2xl border ae-border-line bg-white p-5 shadow-sm sm:flex-row sm:items-center sm:justify-between">
          <div className="min-w-0">
            <h1 className="text-2xl font-bold ae-text-navy sm:text-3xl">
              Client Dashboard
            </h1>

            <p className="mt-1 break-words text-sm ae-text-steel">
              Welcome,{" "}
              {profile?.full_name || "Client"}
            </p>

            <p className="mt-1 break-all text-xs ae-text-steel">
              {user.email}
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <a
              href={CONTACT_PATH}
              className={`${OUTLINE_BUTTON} ae-text-navy`}
            >
              Contact Support
            </a>

            <button
              type="button"
              onClick={onLogout}
              disabled={loggingOut}
              className={NAVY_BUTTON}
            >
              {loggingOut
                ? "Signing out..."
                : "Logout"}
            </button>
          </div>
        </div>

        <div className="flex flex-col gap-6 lg:flex-row">

          {/* Mobile navigation */}

          <div className="relative lg:hidden">
            <button
              type="button"
              onClick={() =>
                setMenuOpen((previous) => !previous)
              }
              aria-expanded={menuOpen}
              aria-controls="client-mobile-navigation"
              className="flex w-full items-center justify-between rounded-2xl border ae-border-line bg-white px-4 py-3 shadow-sm"
            >
              <span className="font-bold ae-text-navy">
                {
                  TABS.find(
                    (tab) => tab.id === activeTab
                  )?.label
                }
              </span>

              <svg
                width="23"
                height="23"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                aria-hidden="true"
                className={`transition-transform ${
                  menuOpen ? "rotate-180" : ""
                }`}
              >
                <path d="m6 9 6 6 6-6" />
              </svg>
            </button>

            {menuOpen && (
              <nav
                id="client-mobile-navigation"
                aria-label="Mobile dashboard navigation"
                className="mt-2 space-y-1 rounded-xl border ae-border-line bg-white p-2 shadow-sm"
              >
                {renderNavigation()}
              </nav>
            )}
          </div>

          {/* Desktop sidebar */}

          <nav
            aria-label="Dashboard navigation"
            className="hidden w-64 shrink-0 self-start rounded-2xl border ae-border-line bg-white p-3 shadow-sm lg:block"
          >
            <div className="mb-3 border-b ae-border-line px-4 py-3">
              <img
                src="/logo.png"
                alt="Ammar E-Commerce"
                className="mb-3 h-10 w-auto object-contain"
              />

              <p className="text-sm font-bold ae-text-navy">
                Client Portal
              </p>
            </div>

            <div className="flex flex-col gap-2">
              {renderNavigation()}
            </div>

            <div className="mt-4 border-t ae-border-line px-3 pt-4">
              <p className="mb-2 text-xs ae-text-steel">
                Need assistance?
              </p>

              <a
                href={`mailto:${SUPPORT_EMAIL}`}
                className="break-all text-xs font-semibold ae-text-navy hover:underline"
              >
                {SUPPORT_EMAIL}
              </a>
            </div>
          </nav>

          {/* Dashboard content */}

          <div className="min-w-0 flex-1 space-y-6">
            <AlertMessage message={logoutError || error} />

            {/* Overview */}

            {activeTab === "overview" && (
              <>
                {!profile ? (
                  <NoProfileNotice />
                ) : (
                  <>
                    <div className="ae-bg-navy rounded-2xl p-6 text-white shadow-sm sm:p-8">
                      <p className="mb-2 text-xs font-semibold text-white/70">
                        Your Registered Company
                      </p>

                      <h2 className="break-words text-2xl font-bold sm:text-3xl">
                        {profile.company_name ||
                          "Company name not added yet"}
                      </h2>

                      <div className="mt-4 flex flex-wrap items-center gap-3">
                        <span className="rounded-full bg-white/15 px-3 py-1.5 text-xs font-semibold text-white">
                          Status:{" "}
                          {profile.company_status ||
                            "Not added yet"}
                        </span>

                        {profile.ein_number && (
                          <span className="rounded-full bg-white/10 px-3 py-1.5 text-xs font-semibold">
                            EIN: {profile.ein_number}
                          </span>
                        )}
                      </div>

                      <button
                        type="button"
                        onClick={() =>
                          changeTab("company")
                        }
                        className="mt-5 cursor-pointer rounded-lg border border-white/30 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-white/10"
                      >
                        View Company Details
                      </button>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                      <StatCard
                        label="Company Renewal Date"
                        value={formatDate(
                          profile.renewal_date
                        )}
                        footer={
                          <DueBadge
                            date={profile.renewal_date}
                          />
                        }
                      />

                      <StatCard
                        label="Next Tax Filing"
                        value={formatDate(
                          profile.tax_filing_date
                        )}
                        footer={
                          <DueBadge
                            date={profile.tax_filing_date}
                          />
                        }
                      />

                      <StatCard
                        label="Available Documents"
                        value={`${documents.length} file${
                          documents.length === 1
                            ? ""
                            : "s"
                        }`}
                        footer={
                          <button
                            type="button"
                            onClick={() =>
                              changeTab("documents")
                            }
                            className="cursor-pointer text-sm font-bold ae-text-orange hover:underline"
                          >
                            View Documents
                          </button>
                        }
                      />
                    </div>

                    <Card
                      title="Quick Actions"
                      subtitle="Access important business information."
                    >
                      <div className="grid gap-3 sm:grid-cols-2">
                        {[
                          {
                            id: "company",
                            title: "Company Information",
                            desc: "Review your registered business details.",
                          },
                          {
                            id: "tax",
                            title: "Tax & Renewal",
                            desc: "View your recorded filing and renewal dates.",
                          },
                          {
                            id: "documents",
                            title: "Business Documents",
                            desc: "View or download your company files.",
                          },
                          {
                            id: "profile",
                            title: "Account Settings",
                            desc: "Manage your email and password.",
                          },
                        ].map((item) => (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() =>
                              changeTab(item.id)
                            }
                            className="cursor-pointer rounded-xl border ae-border-line p-4 text-left transition hover:border-[var(--orange)] hover:bg-orange-50/30"
                          >
                            <p className="text-sm font-bold ae-text-navy">
                              {item.title}
                            </p>

                            <p className="mt-1 text-xs leading-relaxed ae-text-steel">
                              {item.desc}
                            </p>
                          </button>
                        ))}
                      </div>
                    </Card>

                    <SupportCard
                      title="Have a question?"
                      description="If you have any questions about your company, tax filings, renewal or documents, contact our team for assistance."
                    />
                  </>
                )}
              </>
            )}

            {/* Company details */}

            {activeTab === "company" && (
              <>
                {!profile ? (
                  <NoProfileNotice />
                ) : (
                  <>
                    <Card
                      title="Company Details"
                      subtitle="Your registered company and ownership information."
                      right={
                        <span className="rounded-full bg-[var(--navy-pale)] px-3 py-1.5 text-xs font-semibold ae-text-navy">
                          Status:{" "}
                          {profile.company_status ||
                            "Not added yet"}
                        </span>
                      }
                    >
                      <div className="grid gap-4 sm:grid-cols-2">
                        <DetailItem
                          label="Company Name"
                          value={profile.company_name}
                        />

                        <DetailItem
                          label="Owner Name"
                          value={profile.full_name}
                        />

                        <DetailItem
                          label="Phone Number"
                          value={
                            profile.phone_number ||
                            profile.phone
                          }
                        />

                        <DetailItem
                          label="Registered Email"
                          value={user.email}
                        />

                        <DetailItem
                          label="EIN Number"
                          value={profile.ein_number}
                          action={
                            profile.ein_number ? (
                              <button
                                type="button"
                                onClick={() =>
                                  copyEin(
                                    profile.ein_number
                                  )
                                }
                                className="cursor-pointer text-xs font-bold ae-text-orange hover:underline"
                              >
                                {copied
                                  ? "Copied!"
                                  : "Copy"}
                              </button>
                            ) : null
                          }
                        />

                        <DetailItem
                          label="Registration Date"
                          value={formatDate(
                            profile.registration_date
                          )}
                        />

                        <DetailItem
                          label="State of Formation"
                          value={
                            profile.state ||
                            profile.state_of_formation
                          }
                        />

                        <DetailItem
                          label="Renewal Date"
                          value={formatDate(
                            profile.renewal_date
                          )}
                        />

                        <div className="min-w-0 sm:col-span-2">
                          <DetailItem
                            label="Company Address"
                            value={profile.company_address}
                          />
                        </div>
                      </div>
                    </Card>

                    <Card
                      title="Key Documents"
                      subtitle="Access your Articles of Organization and EIN documents."
                    >
                      <div className="space-y-6">
                        <DocumentGroup
                          title="Articles of Organization"
                          documents={articleDocs}
                          documentAction={documentAction}
                          onOpen={openDocument}
                          emptyText="Articles of Organization have not been added yet."
                        />

                        <DocumentGroup
                          title="EIN Document"
                          documents={einDocs}
                          documentAction={documentAction}
                          onOpen={openDocument}
                          emptyText="Your EIN document has not been added yet."
                        />
                      </div>
                    </Card>

                    <SupportCard
                      title="Update Company Information"
                      description="Need to update your business address, ownership information or other company details? Contact our team."
                    />
                  </>
                )}
              </>
            )}

            {/* Tax and renewal */}

            {activeTab === "tax" && (
              <>
                {!profile ? (
                  <NoProfileNotice />
                ) : (
                  <>
                    <Card
                      title="Company Renewal"
                      subtitle="Track your recorded company renewal date."
                      right={
                        <DueBadge
                          date={profile.renewal_date}
                        />
                      }
                    >
                      <div className="grid gap-4 sm:grid-cols-2">
                        <DetailItem
                          label="Renewal Date"
                          value={formatDate(
                            profile.renewal_date
                          )}
                        />

                        <DetailItem
                          label="Company Status"
                          value={profile.company_status}
                        />
                      </div>

                      <NotesBox
                        notes={profile.renewal_notes}
                      />
                    </Card>

                    <Card
                      title="Tax Filing Details"
                      subtitle="Review your recorded tax filing requirements and dates."
                      right={
                        <DueBadge
                          date={profile.tax_filing_date}
                        />
                      }
                    >
                      <div className="grid gap-4 sm:grid-cols-2">
                        <DetailItem
                          label="Tax Type"
                          value={profile.tax_type}
                        />

                        <DetailItem
                          label="Tax Filing Date"
                          value={formatDate(
                            profile.tax_filing_date
                          )}
                        />
                      </div>

                      <NotesBox
                        notes={profile.tax_notes}
                      />
                    </Card>

                    <div className="rounded-xl border border-amber-200 bg-amber-50 p-4">
                      <p className="mb-1 text-sm font-bold text-amber-800">
                        Important Information
                      </p>

                      <p className="text-sm leading-relaxed text-amber-900">
                        The dates shown in your dashboard
                        are based on your recorded account
                        information. Please contact our
                        team to confirm your current
                        filing obligations and deadlines.
                      </p>
                    </div>

                    <SupportCard
                      title="Need Help With Tax or Renewal?"
                      description="Contact our team for assistance with your company renewal, federal tax filing or state compliance requirements."
                    />
                  </>
                )}
              </>
            )}

            {/* Documents */}

            {activeTab === "documents" && (
              <>
                {!profile ? (
                  <NoProfileNotice />
                ) : (
                  <Card
                    title="Business Documents"
                    subtitle="View and download documents shared with your account."
                    right={
                      <span className="rounded-full bg-[var(--navy-pale)] px-3 py-1.5 text-xs font-bold ae-text-navy">
                        {documents.length} Documents
                      </span>
                    }
                  >
                    {documents.length === 0 ? (
                      <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50 p-8 text-center">
                        <p className="mb-2 font-bold ae-text-navy">
                          No documents available
                        </p>

                        <p className="text-sm ae-text-steel">
                          Your company documents will
                          appear here once they have been
                          uploaded by our team.
                        </p>
                      </div>
                    ) : (
                      <>
                        <div className="mb-6">
                          <label
                            htmlFor="document-search"
                            className="mb-2 block text-xs font-bold ae-text-steel"
                          >
                            Search Documents
                          </label>

                          <input
                            id="document-search"
                            type="search"
                            value={search}
                            onChange={(event) =>
                              setSearch(event.target.value)
                            }
                            placeholder="Search by document name or type..."
                            className={INPUT_CLASS}
                          />
                        </div>

                        {filteredDocs.length === 0 ? (
                          <div className="rounded-xl border border-dashed border-slate-300 p-6 text-center">
                            <p className="text-sm ae-text-steel">
                              No matching documents found.
                            </p>

                            <button
                              type="button"
                              onClick={() => setSearch("")}
                              className="mt-3 cursor-pointer text-sm font-bold ae-text-orange"
                            >
                              Clear Search
                            </button>
                          </div>
                        ) : (
                          <div className="space-y-8">
                            {[
                              {
                                id: "articles",
                                title:
                                  "Articles of Organization",
                              },
                              {
                                id: "ein",
                                title: "EIN Document",
                              },
                              {
                                id: "other",
                                title: "Other Documents",
                              },
                            ].map((group) => {
                              const groupDocs =
                                filteredDocs.filter(
                                  (doc) =>
                                    getDocumentGroup(doc) ===
                                    group.id
                                );

                              if (
                                groupDocs.length === 0 &&
                                (
                                  search.trim() ||
                                  group.id === "other"
                                )
                              ) {
                                return null;
                              }

                              return (
                                <DocumentGroup
                                  key={group.id}
                                  title={group.title}
                                  documents={groupDocs}
                                  documentAction={
                                    documentAction
                                  }
                                  onOpen={openDocument}
                                  emptyText="No documents added yet."
                                />
                              );
                            })}
                          </div>
                        )}
                      </>
                    )}
                  </Card>
                )}

                <SupportCard
                  title="Missing a Document?"
                  description="If a business document is missing or you are unable to access an uploaded file, contact our support team."
                />
              </>
            )}

            {/* Profile and security */}

            {activeTab === "profile" && (
              <ProfileSecurity
                user={user}
                profile={profile}
                isCurrentUser={isCurrentUser}
              />
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

// Main login and authentication page

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [user, setUser] = useState(null);

  const [checkingSession, setCheckingSession] =
    useState(true);

  const [loading, setLoading] = useState("");

  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  const [recoveryMode, setRecoveryMode] =
    useState(false);

  const [newPassword, setNewPassword] =
    useState("");

  const [confirmPassword, setConfirmPassword] =
    useState("");

  const [passwordUpdated, setPasswordUpdated] =
    useState(false);

  const [dashboard, setDashboard] =
    useState(null);

  const [retryCount, setRetryCount] =
    useState(0);

  const sessionUserRef = useRef(null);

  const userId = user?.id || null;

  // Listen for authentication and session changes

  useEffect(() => {
    let active = true;

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(
      (event, session) => {
        if (!active) return;

        const nextUser = session?.user || null;

        sessionUserRef.current =
          nextUser?.id || null;

        setUser(nextUser);
        setCheckingSession(false);

        if (event === "PASSWORD_RECOVERY") {
          setRecoveryMode(true);
          setPasswordUpdated(false);
          setNewPassword("");
          setConfirmPassword("");
          setError("");
          setNotice("");
        }

        if (event === "SIGNED_OUT") {
          setDashboard(null);
          setRecoveryMode(false);
          setPasswordUpdated(false);
          setPassword("");
          setNewPassword("");
          setConfirmPassword("");
          setError("");
          setNotice("");
        }
      }
    );

    return () => {
      active = false;
      subscription.unsubscribe();
    };
  }, []);

  // Load the authenticated account and permissions

  useEffect(() => {
    let active = true;

    if (!userId || recoveryMode) {
      setDashboard(null);
      return;
    }

    async function loadDashboard() {
      setDashboard({
        ownerId: userId,
        status: "loading",
        isAdmin: false,
        profile: null,
        documents: [],
      });

      try {
        const {
          data: adminResult,
          error: adminError,
        } = await supabase.rpc("is_admin");

        if (adminError) throw adminError;

        if (!active) return;

        if (
          adminResult !== true &&
          adminResult !== false
        ) {
          throw new Error(
            "Account permissions could not be verified"
          );
        }

        if (adminResult === true) {
          setDashboard({
            ownerId: userId,
            status: "ready",
            isAdmin: true,
            profile: null,
            documents: [],
          });

          return;
        }

        const {
          data: clientProfile,
          error: profileError,
        } = await supabase
          .from("client_profiles")
          .select("*")
          .eq("auth_user_id", userId)
          .maybeSingle();

        if (profileError) throw profileError;

        if (!active) return;

        let clientDocuments = [];

        if (clientProfile) {
          const {
            data,
            error: documentsError,
          } = await supabase
            .from("client_documents")
            .select("*")
            .eq("client_id", clientProfile.id)
            .order("uploaded_at", {
              ascending: false,
            });

          if (documentsError) {
            throw documentsError;
          }

          clientDocuments = data || [];
        }

        if (
          !active ||
          sessionUserRef.current !== userId
        ) {
          return;
        }

        setDashboard({
          ownerId: userId,
          status: "ready",
          isAdmin: false,
          profile: clientProfile,
          documents: clientDocuments,
        });
      } catch {
        if (!active) return;

        setDashboard({
          ownerId: userId,
          status: "error",
          isAdmin: false,
          profile: null,
          documents: [],
        });
      }
    }

    loadDashboard();

    return () => {
      active = false;
    };
  }, [userId, recoveryMode, retryCount]);

  // Client and administrator login

  async function handleLogin(event) {
    event.preventDefault();

    if (loading) return;

    setError("");
    setNotice("");
    setLoading("login");

    try {
      const { error } =
        await supabase.auth.signInWithPassword({
          email: email.trim(),
          password,
        });

      if (error) throw error;

      setPassword("");
    } catch (error) {
      setError(
        getErrorMessage(
          error,
          "Unable to sign in. Please try again."
        )
      );
    } finally {
      setLoading("");
    }
  }

  // Send password recovery email

  async function handleForgotPassword() {
    if (loading) return;

    setError("");
    setNotice("");

    const trimmedEmail = email.trim();

    if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
        trimmedEmail
      )
    ) {
      setError(
        "Please enter your registered email address first."
      );

      return;
    }

    setLoading("reset");

    try {
      const { error } =
        await supabase.auth.resetPasswordForEmail(
          trimmedEmail,
          {
            redirectTo:
              `${window.location.origin}/login`,
          }
        );

      if (error) throw error;

      setNotice(
        "If an account exists for this email address, you will receive a password reset link. Please check your inbox and spam folder."
      );
    } catch (error) {
      setError(
        getErrorMessage(
          error,
          "Unable to send the password reset email. Please try again."
        )
      );
    } finally {
      setLoading("");
    }
  }

  // Update password after recovery

  async function handleSetNewPassword(event) {
    event.preventDefault();

    if (loading) return;

    setError("");
    setNotice("");

    if (!user || !recoveryMode) {
      setError(
        "Your recovery session is unavailable. Please request a new password reset link."
      );
      return;
    }

    if (newPassword.length < 8) {
      setError(
        "Your new password must contain at least 8 characters."
      );
      return;
    }

    if (newPassword !== confirmPassword) {
      setError("The passwords do not match.");
      return;
    }

    setLoading("password");

    try {
      const { error } =
        await supabase.auth.updateUser({
          password: newPassword,
        });

      if (error) throw error;

      setNewPassword("");
      setConfirmPassword("");
      setPasswordUpdated(true);

      setNotice(
        "Your password has been updated successfully."
      );
    } catch (error) {
      setError(
        getErrorMessage(
          error,
          "Unable to update your password. Your recovery link may have expired."
        )
      );
    } finally {
      setLoading("");
    }
  }

  // Sign out of the current account

  async function handleLogout() {
    if (loading) return;

    setError("");
    setNotice("");
    setLoading("logout");

    try {
      const { error } =
        await supabase.auth.signOut();

      if (error) throw error;

      sessionUserRef.current = null;

      setUser(null);
      setDashboard(null);
      setRecoveryMode(false);
      setPasswordUpdated(false);
      setPassword("");
      setNewPassword("");
      setConfirmPassword("");
    } catch (error) {
      setError(
        getErrorMessage(
          error,
          "Unable to sign out. Please try again."
        )
      );
    } finally {
      setLoading("");
    }
  }

  // Initial session loading

  if (checkingSession) {
    return (
      <LoadingScreen
        message="Checking your session..."
      />
    );
  }

  // Password recovery screen

  if (recoveryMode) {
    return (
      <AuthShell
        recovery
        title={
          passwordUpdated
            ? "Password Updated"
            : "Set New Password"
        }
        subtitle={
          passwordUpdated
            ? "Your account password has been updated."
            : "Create a new password for your client account."
        }
      >
        <div className="space-y-4">
          <AlertMessage message={error} />

          <AlertMessage
            message={notice}
            success
          />

          {passwordUpdated ? (
            <button
              type="button"
              onClick={() => {
                setNotice("");
                setError("");
                setRecoveryMode(false);
                setPasswordUpdated(false);
              }}
              className={`${NAVY_BUTTON} w-full`}
            >
              Continue to Dashboard
            </button>
          ) : (
            <form
              onSubmit={handleSetNewPassword}
              className="space-y-4"
            >
              <PasswordField
                id="recovery-password"
                label="New Password"
                value={newPassword}
                onChange={setNewPassword}
                autoComplete="new-password"
                minLength={8}
                disabled={Boolean(loading)}
              />

              <PasswordField
                id="recovery-confirm-password"
                label="Confirm New Password"
                value={confirmPassword}
                onChange={setConfirmPassword}
                autoComplete="new-password"
                minLength={8}
                disabled={Boolean(loading)}
              />

              <p className="text-xs ae-text-steel">
                Your password must contain at least
                8 characters.
              </p>

              <button
                type="submit"
                disabled={Boolean(loading)}
                className={`${NAVY_BUTTON} w-full`}
              >
                {loading === "password"
                  ? "Updating Password..."
                  : "Update Password"}
              </button>
            </form>
          )}

          <button
            type="button"
            onClick={handleLogout}
            disabled={Boolean(loading)}
            className="block w-full cursor-pointer text-center text-sm font-semibold ae-text-orange disabled:opacity-50"
          >
            Back to Login
          </button>
        </div>
      </AuthShell>
    );
  }

  // Authenticated account

  if (user) {
    if (
      !dashboard ||
      dashboard.ownerId !== user.id ||
      dashboard.status === "loading"
    ) {
      return (
        <LoadingScreen
          message="Loading your dashboard..."
        />
      );
    }

    if (dashboard.status === "error") {
      return (
        <AuthShell
          title="Unable to Load Dashboard"
          subtitle="Your account information could not be retrieved. Please try again or contact support."
        >
          <div className="space-y-4">
            <AlertMessage message={error} />

            <button
              type="button"
              onClick={() =>
                setRetryCount((count) => count + 1)
              }
              disabled={Boolean(loading)}
              className={`${PRIMARY_BUTTON} w-full`}
            >
              Try Again
            </button>

            <button
              type="button"
              onClick={handleLogout}
              disabled={Boolean(loading)}
              className={`${OUTLINE_BUTTON} w-full`}
            >
              {loading === "logout"
                ? "Signing out..."
                : "Logout"}
            </button>

            <a
              href={`mailto:${SUPPORT_EMAIL}`}
              className="block break-all text-center text-sm font-semibold ae-text-navy"
            >
              {SUPPORT_EMAIL}
            </a>
          </div>
        </AuthShell>
      );
    }

    // Administrator dashboard

    if (dashboard.isAdmin === true) {
      return (
        <>
          {error && (
            <div className="mx-auto max-w-6xl px-4 pt-4">
              <AlertMessage message={error} />
            </div>
          )}

          <AdminDashboard
            key={user.id}
            user={user}
            onLogout={handleLogout}
          />
        </>
      );
    }

    // Client dashboard

    return (
      <ClientDashboard
        key={user.id}
        user={user}
        profile={dashboard.profile}
        documents={dashboard.documents}
        onLogout={handleLogout}
        loggingOut={loading === "logout"}
        logoutError={error}
        sessionUserRef={sessionUserRef}
      />
    );
  }

  // Login screen

  return (
    <AuthShell
      title="Client Login"
      subtitle="Sign in to manage your company information, business documents and account details."
    >
      <div className="space-y-4">
        <AlertMessage message={error} />

        <AlertMessage
          message={notice}
          success
        />

        <form
          onSubmit={handleLogin}
          className="space-y-4"
        >
          <div>
            <label
              htmlFor="email"
              className="mb-2 block text-sm font-semibold text-slate-700"
            >
              Email Address
            </label>

            <input
              id="email"
              type="email"
              autoComplete="username"
              required
              disabled={Boolean(loading)}
              value={email}
              onChange={(event) =>
                setEmail(event.target.value)
              }
              placeholder="Enter your registered email"
              className={INPUT_CLASS}
            />
          </div>

          <PasswordField
            id="password"
            label="Password"
            value={password}
            onChange={setPassword}
            disabled={Boolean(loading)}
          />

          <div className="text-right">
            <button
              type="button"
              onClick={handleForgotPassword}
              disabled={Boolean(loading)}
              className="cursor-pointer text-sm font-semibold ae-text-orange hover:underline disabled:opacity-50"
            >
              {loading === "reset"
                ? "Sending reset link..."
                : "Forgot Password?"}
            </button>
          </div>

          <button
            type="submit"
            disabled={Boolean(loading)}
            className={`${NAVY_BUTTON} w-full`}
          >
            {loading === "login"
              ? "Signing In..."
              : "Sign In"}
          </button>
        </form>

        <div className="mt-6 border-t ae-border-line pt-5 text-center">
          <p className="mb-2 text-sm font-semibold ae-text-navy">
            Need help accessing your account?
          </p>

          <a
            href={`mailto:${SUPPORT_EMAIL}`}
            className="break-all text-sm ae-text-orange hover:underline"
          >
            {SUPPORT_EMAIL}
          </a>

          <p className="mt-3 text-xs leading-relaxed ae-text-steel">
            Client accounts are provided by the
            Ammar E-Commerce team.
          </p>

          <a
            href={CONTACT_PATH}
            className="mt-2 inline-block text-sm font-bold ae-text-navy hover:underline"
          >
            Contact Us
          </a>
        </div>
      </div>
    </AuthShell>
  );
}