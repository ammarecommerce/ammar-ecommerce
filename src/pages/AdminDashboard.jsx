import {
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";

import { supabase } from "../lib/supabase";

// Configuration

const EMPTY_FORM = {
  full_name: "",
  company_name: "",
  phone: "",
  company_address: "",
  state: "",
  ein_number: "",
  company_status: "Active",
  registration_date: "",
  renewal_date: "",
  renewal_notes: "",
  tax_type: "",
  tax_filing_date: "",
  tax_notes: "",
};

const DOCUMENT_TYPES = [
  {
    value: "articles",
    label: "Articles of Organization",
  },
  {
    value: "ein",
    label: "EIN Document",
  },
  {
    value: "other",
    label: "Other Document",
  },
];

const COMPANY_STATUSES = [
  "Active",
  "Pending",
  "Inactive",
];

const STORAGE_BUCKET = "client-documents";

const MAX_FILE_SIZE = 25 * 1024 * 1024;

const INPUT_CLASS =
  "mt-2 w-full min-w-0 rounded-lg border border-slate-300 bg-white p-3 text-sm text-slate-900 outline-none transition focus:border-[var(--orange)] focus:ring-2 focus:ring-orange-100 disabled:opacity-50";

const PRIMARY_BUTTON =
  "ae-btn-primary inline-flex items-center justify-center gap-2 rounded-lg px-4 py-3 text-sm font-bold cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed";

const NAVY_BUTTON =
  "ae-btn-navy inline-flex items-center justify-center gap-2 rounded-lg px-5 py-3 text-sm font-bold cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed";

const OUTLINE_BUTTON =
  "inline-flex items-center justify-center rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed";

const DELETE_BUTTON =
  "inline-flex items-center justify-center rounded-lg border border-red-200 px-4 py-2.5 text-sm font-semibold text-red-700 transition hover:bg-red-50 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed";

// Utility functions

function documentTypeLabel(value) {
  return (
    DOCUMENT_TYPES.find(
      (type) => type.value === value
    )?.label || "Other Document"
  );
}

function dateInputValue(value) {
  return value ? String(value).slice(0, 10) : "";
}

function formFromClient(client) {
  return {
    full_name: client.full_name || "",
    company_name: client.company_name || "",
    phone: client.phone || client.phone_number || "",
    company_address: client.company_address || "",
    state: client.state || "",
    ein_number: client.ein_number || "",
    company_status: client.company_status || "Pending",
    registration_date: dateInputValue(
      client.registration_date
    ),
    renewal_date: dateInputValue(client.renewal_date),
    renewal_notes: client.renewal_notes || "",
    tax_type: client.tax_type || "",
    tax_filing_date: dateInputValue(
      client.tax_filing_date
    ),
    tax_notes: client.tax_notes || "",
  };
}

function formatDate(value) {
  if (!value) return "Not added";

  const date = new Date(
    `${String(value).slice(0, 10)}T00:00:00`
  );

  if (Number.isNaN(date.getTime())) {
    return "Not added";
  }

  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

function getErrorMessage(error, fallback) {
  const message = String(error?.message || "");

  if (
    message.toLowerCase().includes("failed to fetch") ||
    message.toLowerCase().includes("network")
  ) {
    return "Unable to connect to the server. Please check your connection and try again.";
  }

  if (error?.code === "23505") {
    return "A matching record already exists. Please check the client information.";
  }

  return message || fallback;
}

async function fetchAllRows(createQuery) {
  const rows = [];
  const pageSize = 100;

  let offset = 0;

  while (true) {
    const { data, error } = await createQuery().range(
      offset,
      offset + pageSize - 1
    );

    if (error) throw error;

    const batch = data || [];

    rows.push(...batch);

    if (batch.length < pageSize) {
      return rows;
    }

    offset += pageSize;
  }
}

// Status badge

function StatusBadge({ status }) {
  const colors = {
    Active: "bg-emerald-100 text-emerald-800",
    Pending: "bg-amber-100 text-amber-800",
    Inactive: "bg-slate-100 text-slate-600",
  };

  return (
    <span
      className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${
        colors[status] ||
        "bg-slate-100 text-slate-600"
      }`}
    >
      {status || "Not added"}
    </span>
  );
}

// Dashboard summary card

function StatCard({
  label,
  value,
  color = "navy",
  active,
  onClick,
  disabled,
}) {
  const colors = {
    navy: "bg-blue-50 text-[var(--navy)]",
    green: "bg-emerald-50 text-emerald-700",
    amber: "bg-amber-50 text-amber-700",
    slate: "bg-slate-100 text-slate-600",
  };

  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-pressed={active}
      className={`min-w-0 cursor-pointer rounded-2xl border bg-white p-5 text-left shadow-sm transition hover:border-[var(--orange)] disabled:cursor-not-allowed disabled:opacity-60 ${
        active
          ? "border-[var(--orange)]"
          : "ae-border-line"
      }`}
    >
      <p className="mb-3 text-xs font-semibold ae-text-steel sm:text-sm">
        {label}
      </p>

      <div
        className={`inline-flex min-w-12 items-center justify-center rounded-xl px-3 py-2 text-2xl font-bold ${
          colors[color]
        }`}
      >
        {value}
      </div>
    </button>
  );
}

// Notification message

function AlertMessage({
  message,
  type = "error",
}) {
  if (!message) return null;

  const styles = {
    error: "border-red-200 bg-red-50 text-red-700",
    success:
      "border-emerald-200 bg-emerald-50 text-emerald-800",
    warning:
      "border-amber-200 bg-amber-50 text-amber-900",
  };

  return (
    <div
      role={type === "error" ? "alert" : "status"}
      className={`rounded-xl border p-4 text-sm leading-relaxed ${styles[type]}`}
    >
      {message}
    </div>
  );
}

// Loading indicator

function LoadingIndicator({ text }) {
  return (
    <div
      role="status"
      className="flex items-center justify-center gap-3 py-6"
    >
      <div className="h-5 w-5 animate-spin rounded-full border-2 border-orange-100 border-t-[var(--orange)] motion-reduce:animate-none" />

      <p className="text-sm ae-text-steel">
        {text}
      </p>
    </div>
  );
}

// Form section

function FormSection({
  title,
  description,
  children,
}) {
  return (
    <div className="min-w-0 rounded-xl border ae-border-line p-4 sm:p-5">
      <h3 className="font-bold ae-text-navy">
        {title}
      </h3>

      {description && (
        <p className="mt-1 text-xs leading-relaxed ae-text-steel sm:text-sm">
          {description}
        </p>
      )}

      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        {children}
      </div>
    </div>
  );
}

// Reusable form field

function FormField({
  label,
  name,
  value,
  onChange,
  type = "text",
  placeholder,
  fullWidth = false,
  textarea = false,
  options,
  list,
  children,
}) {
  return (
    <label
      className={`block min-w-0 text-sm font-semibold text-slate-700 ${
        fullWidth ? "sm:col-span-2" : ""
      }`}
    >
      {label}

      {textarea ? (
        <textarea
          name={name}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          rows={3}
          className={`${INPUT_CLASS} resize-y`}
        />
      ) : options ? (
        <select
          name={name}
          value={value}
          onChange={onChange}
          className={INPUT_CLASS}
        >
          {options.map((option) => (
            <option
              key={option}
              value={option}
            >
              {option}
            </option>
          ))}
        </select>
      ) : (
        <input
          type={type}
          name={name}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          list={list}
          className={INPUT_CLASS}
        />
      )}

      {children}
    </label>
  );
}

// Document row

function DocumentRow({
  document,
  busy,
  documentAction,
  onOpen,
  onDelete,
}) {
  return (
    <div className="flex min-w-0 flex-col gap-3 py-4 xl:flex-row xl:items-center xl:justify-between">
      <div className="flex min-w-0 items-start gap-3">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[var(--navy-pale)] ae-text-navy">
          <svg
            width="22"
            height="22"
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

          <div className="mt-2 flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-slate-100 px-2 py-1 text-xs font-semibold ae-text-navy">
              {documentTypeLabel(
                document.document_type
              )}
            </span>

            <span className="text-xs ae-text-steel">
              {formatDate(document.uploaded_at)}
            </span>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap gap-2 xl:shrink-0">
        <button
          type="button"
          onClick={() => onOpen(document)}
          disabled={busy}
          className={OUTLINE_BUTTON}
        >
          {documentAction === `${document.id}-view`
            ? "Opening..."
            : "View"}
        </button>

        <button
          type="button"
          onClick={() => onOpen(document, true)}
          disabled={busy}
          className={`${NAVY_BUTTON} px-3 py-2.5`}
        >
          {documentAction ===
          `${document.id}-download`
            ? "Preparing..."
            : "Download"}
        </button>

        <button
          type="button"
          onClick={() => onDelete(document)}
          disabled={busy}
          className={`${DELETE_BUTTON} px-3`}
        >
          Delete
        </button>
      </div>
    </div>
  );
}

// Main administrator dashboard

export default function AdminDashboard({
  user,
  onLogout,
}) {
  const [clients, setClients] = useState([]);

  const [selectedClient, setSelectedClient] =
    useState(null);

  const [form, setForm] = useState({
    ...EMPTY_FORM,
  });

  const [clientEmail, setClientEmail] =
    useState("");

  const [documents, setDocuments] =
    useState([]);

  const [file, setFile] = useState(null);

  const [documentType, setDocumentType] =
    useState("articles");

  const [fileInputKey, setFileInputKey] =
    useState(0);

  const [search, setSearch] = useState("");

  const [statusFilter, setStatusFilter] =
    useState("All");

  const [documentSearch, setDocumentSearch] =
    useState("");

  const [loadingClients, setLoadingClients] =
    useState(true);

  const [loadingDocuments, setLoadingDocuments] =
    useState(false);

  const [busyAction, setBusyAction] =
    useState("");

  const [documentAction, setDocumentAction] =
    useState("");

  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [warning, setWarning] = useState("");

  const [clientListError, setClientListError] =
    useState("");

  const [documentListError, setDocumentListError] =
    useState("");

  const [documentsVersion, setDocumentsVersion] =
    useState(0);

  const actionLock = useRef(false);
  const clientRequest = useRef(0);
  const formRef = useRef(null);
  const activeClientId = useRef(null);
  const mountedRef = useRef(false);

  const busy =
    Boolean(busyAction) || Boolean(documentAction);

  const selectedClientId =
    selectedClient?.id || null;

  const initialForm = selectedClient
    ? formFromClient(selectedClient)
    : EMPTY_FORM;

  const isDirty =
    JSON.stringify(form) !==
      JSON.stringify(initialForm) ||
    Boolean(clientEmail.trim()) ||
    Boolean(file);

  useEffect(() => {
    mountedRef.current = true;

    return () => {
      mountedRef.current = false;
    };
  }, []);

  // Clear action notifications

  function clearNotifications() {
    setError("");
    setMessage("");
    setWarning("");
  }

  // Prevent concurrent actions

  function startAction(action) {
    if (actionLock.current) return false;

    actionLock.current = true;
    setBusyAction(action);
    clearNotifications();

    return true;
  }

  function finishAction() {
    actionLock.current = false;
    setBusyAction("");
    setDocumentAction("");
  }

  // Load client profiles

  const loadClients = useCallback(async () => {
    const requestId = ++clientRequest.current;

    setLoadingClients(true);
    setClientListError("");

    try {
      const data = await fetchAllRows(() =>
        supabase
          .from("client_profiles")
          .select("*")
          .order("created_at", {
            ascending: false,
          })
          .order("id", {
            ascending: true,
          })
      );

      if (requestId !== clientRequest.current) {
        return;
      }

      setClients(data);
    } catch (error) {
      if (requestId !== clientRequest.current) {
        return;
      }

      setClientListError(
        getErrorMessage(
          error,
          "Unable to load client profiles."
        )
      );
    } finally {
      if (requestId === clientRequest.current) {
        setLoadingClients(false);
      }
    }
  }, []);

  useEffect(() => {
    loadClients();

    return () => {
      clientRequest.current += 1;
    };
  }, [loadClients]);

  // Load documents for the selected client

  useEffect(() => {
    let active = true;

    setDocuments([]);
    setDocumentListError("");

    if (!selectedClientId) {
      setLoadingDocuments(false);
      return;
    }

    async function loadDocuments() {
      setLoadingDocuments(true);

      try {
        const data = await fetchAllRows(() =>
          supabase
            .from("client_documents")
            .select("*")
            .eq("client_id", selectedClientId)
            .order("uploaded_at", {
              ascending: false,
            })
            .order("id", {
              ascending: true,
            })
        );

        if (
          active &&
          activeClientId.current === selectedClientId
        ) {
          setDocuments(data);
        }
      } catch (error) {
        if (active) {
          setDocumentListError(
            getErrorMessage(
              error,
              "Unable to load client documents."
            )
          );
        }
      } finally {
        if (active) {
          setLoadingDocuments(false);
        }
      }
    }

    loadDocuments();

    return () => {
      active = false;
    };
  }, [selectedClientId, documentsVersion]);

  // Warn before closing an unsaved form

  useEffect(() => {
    if (!isDirty) return;

    function handleBeforeUnload(event) {
      event.preventDefault();
      event.returnValue = "";
    }

    window.addEventListener(
      "beforeunload",
      handleBeforeUnload
    );

    return () => {
      window.removeEventListener(
        "beforeunload",
        handleBeforeUnload
      );
    };
  }, [isDirty]);

  function confirmDiscardChanges() {
    if (!isDirty) return true;

    return window.confirm(
      "You have unsaved changes. Do you want to discard them?"
    );
  }

  // Reset document upload fields

  function resetDocumentForm() {
    setFile(null);
    setDocumentType("articles");
    setDocumentSearch("");
    setFileInputKey((key) => key + 1);
  }

  // Create a new client profile

  function startNewClient() {
    if (actionLock.current) return;

    if (!confirmDiscardChanges()) return;

    activeClientId.current = null;

    setSelectedClient(null);

    setForm({
      ...EMPTY_FORM,
    });

    setClientEmail("");
    setDocuments([]);
    setDocumentListError("");
    setLoadingDocuments(false);

    resetDocumentForm();
    clearNotifications();

    if (window.innerWidth < 1024) {
      formRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  }

  // Select an existing client

  function editClient(client) {
    if (actionLock.current) return;

    if (selectedClient?.id === client.id) {
      return;
    }

    if (!confirmDiscardChanges()) return;

    activeClientId.current = client.id;

    setDocuments([]);
    setLoadingDocuments(true);
    setDocumentListError("");

    setSelectedClient(client);
    setForm(formFromClient(client));
    setClientEmail("");

    resetDocumentForm();
    clearNotifications();

    if (window.innerWidth < 1024) {
      formRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  }

  function handleFieldChange(event) {
    const { name, value } = event.target;

    setForm((current) => ({
      ...current,
      [name]: value,
    }));
  }

  // Save client information

  async function handleSaveClient(event) {
    event.preventDefault();

    if (!startAction("save")) return;

    try {
      if (
        !form.full_name.trim() &&
        !form.company_name.trim()
      ) {
        throw new Error(
          "Please enter the owner name or company name."
        );
      }

      const values = {
        full_name:
          form.full_name.trim() || null,

        company_name:
          form.company_name.trim() || null,

        phone:
          form.phone.trim() || null,

        company_address:
          form.company_address.trim() || null,

        state:
          form.state.trim() || null,

        ein_number:
          form.ein_number.trim() || null,

        company_status:
          form.company_status,

        registration_date:
          form.registration_date || null,

        renewal_date:
          form.renewal_date || null,

        renewal_notes:
          form.renewal_notes.trim() || null,

        tax_type:
          form.tax_type.trim() || null,

        tax_filing_date:
          form.tax_filing_date || null,

        tax_notes:
          form.tax_notes.trim() || null,

        updated_at:
          new Date().toISOString(),
      };

      let result;

      if (selectedClient) {
        result = await supabase
          .from("client_profiles")
          .update(values)
          .eq("id", selectedClient.id)
          .select()
          .single();
      } else {
        const email = clientEmail.trim();

        if (!email) {
          throw new Error(
            "Please enter the client's registered email address."
          );
        }

        const {
          data: authUserId,
          error: lookupError,
        } = await supabase.rpc(
          "admin_get_user_id_by_email",
          {
            target_email: email,
          }
        );

        if (lookupError) throw lookupError;

        if (!authUserId) {
          throw new Error(
            "No authentication account was found for this email. Create or invite the client in Supabase Authentication > Users first."
          );
        }

        const {
          data: existingProfiles,
          error: existingError,
        } = await supabase
          .from("client_profiles")
          .select("id")
          .eq("auth_user_id", authUserId)
          .limit(1);

        if (existingError) throw existingError;

        if (existingProfiles?.length) {
          throw new Error(
            "This authentication account already has a client profile. Please edit the existing profile."
          );
        }

        result = await supabase
          .from("client_profiles")
          .insert({
            ...values,
            auth_user_id: authUserId,
          })
          .select()
          .single();
      }

      if (result.error) {
        throw result.error;
      }

      activeClientId.current = result.data.id;

      setSelectedClient(result.data);

      setForm(
        formFromClient(result.data)
      );

      setClientEmail("");

      setMessage(
        selectedClient
          ? "Client information updated successfully."
          : "New client profile created successfully."
      );

      await loadClients();
    } catch (error) {
      setError(
        getErrorMessage(
          error,
          "Unable to save client information."
        )
      );
    } finally {
      finishAction();
    }
  }

  // Delete client profile and linked files

  async function handleDeleteClient() {
    if (
      !selectedClient ||
      actionLock.current
    ) {
      return;
    }

    const client = selectedClient;

    const confirmed = window.confirm(
      `Permanently delete ${
        client.company_name ||
        client.full_name ||
        "this client"
      } and their linked documents? This does not delete the Supabase authentication account.`
    );

    if (!confirmed) return;

    if (!startAction("delete-client")) return;

    try {
      const clientDocs = await fetchAllRows(() =>
        supabase
          .from("client_documents")
          .select("id, storage_path")
          .eq("client_id", client.id)
          .order("id", {
            ascending: true,
          })
      );

      const paths = [
        ...new Set(
          clientDocs
            .map((doc) => doc.storage_path)
            .filter(Boolean)
        ),
      ];

      const {
        data: deletedClient,
        error: deleteError,
      } = await supabase
        .from("client_profiles")
        .delete()
        .eq("id", client.id)
        .select("id")
        .single();

      if (deleteError) throw deleteError;

      if (!deletedClient) {
        throw new Error(
          "The client profile was not deleted."
        );
      }

      activeClientId.current = null;

      setSelectedClient(null);
      setForm({ ...EMPTY_FORM });
      setClientEmail("");
      setDocuments([]);

      resetDocumentForm();

      let cleanupFailed = false;

      if (paths.length > 0) {
        // Remove storage files in batches

        for (
          let index = 0;
          index < paths.length;
          index += 100
        ) {
          const batch = paths.slice(
            index,
            index + 100
          );

          try {
            const {
              error: storageError,
            } = await supabase.storage
              .from(STORAGE_BUCKET)
              .remove(batch);

            if (storageError) {
              cleanupFailed = true;
            }
          } catch {
            cleanupFailed = true;
          }
        }
      }

      setMessage(
        "Client profile deleted successfully."
      );

      if (cleanupFailed) {
        setWarning(
          `Some storage files could not be removed. Check the ${client.id} folder in Supabase Storage and remove the remaining files manually.`
        );
      }

      await loadClients();
    } catch (error) {
      setError(
        getErrorMessage(
          error,
          "Unable to delete this client."
        )
      );
    } finally {
      finishAction();
    }
  }

  // Upload business documents

  async function handleUploadDocument(event) {
    event.preventDefault();

    if (actionLock.current) return;

    if (!selectedClient) {
      setError("Please select a client first.");
      return;
    }

    if (!file) {
      setError("Please select a document.");
      return;
    }

    if (file.size === 0) {
      setError("The selected file is empty.");
      return;
    }

    if (file.size > MAX_FILE_SIZE) {
      setError(
        "The selected file exceeds the 25 MB limit."
      );
      return;
    }

    const allowedExtensions = [
      "pdf",
      "png",
      "jpg",
      "jpeg",
      "webp",
      "doc",
      "docx",
      "xls",
      "xlsx",
    ];

    const extension = file.name
      .split(".")
      .pop()
      ?.toLowerCase();

    if (!allowedExtensions.includes(extension)) {
      setError(
        "Please select a PDF, image, Word or Excel document."
      );
      return;
    }

    if (!startAction("upload")) return;

    const clientId = selectedClient.id;

    let storagePath = "";
    let uploaded = false;

    try {
      const safeFileName = file.name.replace(
        /[^a-zA-Z0-9._-]/g,
        "_"
      );

      storagePath =
        `${clientId}/${crypto.randomUUID()}-${safeFileName}`;

      const {
        error: uploadError,
      } = await supabase.storage
        .from(STORAGE_BUCKET)
        .upload(storagePath, file, {
          upsert: false,
          contentType: file.type || undefined,
          cacheControl: "60",
        });

      if (uploadError) throw uploadError;

      uploaded = true;

      const {
        error: recordError,
      } = await supabase
        .from("client_documents")
        .insert({
          client_id: clientId,
          file_name: file.name,
          storage_path: storagePath,
          document_type: documentType,
          uploaded_by: user.id,
        });

      if (recordError) throw recordError;

      uploaded = false;

      setFile(null);

      setFileInputKey(
        (key) => key + 1
      );

      setMessage(
        "Document uploaded successfully. It is now listed in the client's documents."
      );

      setDocumentsVersion(
        (version) => version + 1
      );
    } catch (error) {
      if (uploaded && storagePath) {
        try {
          const {
            error: cleanupError,
          } = await supabase.storage
            .from(STORAGE_BUCKET)
            .remove([storagePath]);

          if (cleanupError) {
            setWarning(
              `The upload record failed and the storage file could not be removed. Check ${storagePath} in Supabase Storage.`
            );
          }
        } catch {
          setWarning(
            `Storage cleanup failed. Check ${storagePath} in Supabase Storage.`
          );
        }
      }

      setError(
        getErrorMessage(
          error,
          "Unable to upload the document."
        )
      );
    } finally {
      finishAction();
    }
  }

  // View or download a document

  async function openDocument(
    fileRecord,
    download = false
  ) {
    if (
      actionLock.current ||
      !selectedClient
    ) {
      return;
    }

    const document = documents.find(
      (doc) =>
        doc.id === fileRecord.id &&
        doc.client_id === selectedClient.id
    );

    if (!document?.storage_path) {
      setError(
        "This document is unavailable."
      );
      return;
    }

    const previewWindow = download
      ? null
      : window.open("about:blank", "_blank");

    if (!download && !previewWindow) {
      setError(
        "Please allow browser pop-ups to preview the document."
      );
      return;
    }

    if (previewWindow) {
      previewWindow.opener = null;
    }

    if (!startAction("document")) {
      previewWindow?.close();
      return;
    }

    setDocumentAction(
      `${document.id}-${download ? "download" : "view"}`
    );

    try {
      const { data, error } =
        await supabase.storage
          .from(STORAGE_BUCKET)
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

      if (
        !data?.signedUrl ||
        !mountedRef.current ||
        activeClientId.current !== document.client_id
      ) {
        throw new Error(
          "The document is no longer available."
        );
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
      previewWindow?.close();

      setError(
        getErrorMessage(
          error,
          "Unable to open the document."
        )
      );
    } finally {
      finishAction();
    }
  }

  // Delete an individual document

  async function handleDeleteDocument(document) {
    if (
      actionLock.current ||
      !selectedClient
    ) {
      return;
    }

    const clientId = selectedClient.id;

    const matchingDocument = documents.find(
      (doc) =>
        doc.id === document.id &&
        doc.client_id === clientId
    );

    if (!matchingDocument) return;

    const confirmed = window.confirm(
      `Permanently delete "${matchingDocument.file_name}" from this client's account?`
    );

    if (!confirmed) return;

    if (!startAction("delete-document")) return;

    try {
      const {
        data: deletedDocument,
        error: deleteError,
      } = await supabase
        .from("client_documents")
        .delete()
        .eq("id", matchingDocument.id)
        .eq("client_id", clientId)
        .select("id")
        .single();

      if (deleteError) throw deleteError;

      if (!deletedDocument) {
        throw new Error(
          "The document record was not deleted."
        );
      }

      if (matchingDocument.storage_path) {
        try {
          const {
            error: storageError,
          } = await supabase.storage
            .from(STORAGE_BUCKET)
            .remove([
              matchingDocument.storage_path,
            ]);

          if (storageError) {
            throw storageError;
          }
        } catch {
          setWarning(
            `The document record was deleted, but the storage file remains. Remove ${matchingDocument.storage_path} manually from Supabase Storage.`
          );
        }
      }

      setMessage(
        "Document record deleted successfully."
      );

      setDocumentsVersion(
        (version) => version + 1
      );
    } catch (error) {
      setError(
        getErrorMessage(
          error,
          "Unable to delete this document."
        )
      );
    } finally {
      finishAction();
    }
  }

  // Administrator logout

  async function handleAdminLogout() {
    if (actionLock.current) return;

    if (!confirmDiscardChanges()) return;

    if (!startAction("logout")) return;

    try {
      await onLogout();
    } catch (error) {
      setError(
        getErrorMessage(
          error,
          "Unable to sign out."
        )
      );
    } finally {
      if (mountedRef.current) {
        finishAction();
      } else {
        actionLock.current = false;
      }
    }
  }

  // Client search and filters

  const filteredClients = clients.filter(
    (client) => {
      const term =
        search.trim().toLowerCase();

      const matchesSearch = [
        client.company_name,
        client.full_name,
        client.ein_number,
        client.phone,
        client.phone_number,
        client.state,
        client.company_address,
      ]
        .filter(Boolean)
        .some((value) =>
          String(value)
            .toLowerCase()
            .includes(term)
        );

      const matchesStatus =
        statusFilter === "All" ||
        client.company_status === statusFilter;

      return (
        (!term || matchesSearch) &&
        matchesStatus
      );
    }
  );

  // Dashboard statistics

  const activeClients = clients.filter(
    (client) =>
      client.company_status === "Active"
  ).length;

  const pendingClients = clients.filter(
    (client) =>
      client.company_status === "Pending"
  ).length;

  const inactiveClients = clients.filter(
    (client) =>
      client.company_status === "Inactive"
  ).length;

  const filteredDocuments =
    documents.filter((document) => {
      const term =
        documentSearch.trim().toLowerCase();

      return `
        ${document.file_name || ""}
        ${documentTypeLabel(document.document_type)}
      `
        .toLowerCase()
        .includes(term);
    });

  const stats = [
    {
      label: "Total Clients",
      value: clients.length,
      filter: "All",
      color: "navy",
    },
    {
      label: "Active Clients",
      value: activeClients,
      filter: "Active",
      color: "green",
    },
    {
      label: "Pending Clients",
      value: pendingClients,
      filter: "Pending",
      color: "amber",
    },
    {
      label: "Inactive Clients",
      value: inactiveClients,
      filter: "Inactive",
      color: "slate",
    },
  ];

  const statusOptions = [
    ...new Set([
      ...COMPANY_STATUSES,
      form.company_status,
    ]),
  ];

  return (
    <section className="min-h-[70vh] bg-slate-50 px-4 py-6 sm:py-10">
      <div className="mx-auto max-w-6xl">

        {/* Administrator header */}

        <div className="ae-bg-navy mb-6 flex min-w-0 flex-col gap-4 rounded-2xl p-5 text-white shadow-sm sm:flex-row sm:items-center sm:justify-between">
          <div className="min-w-0">
            <h1 className="text-2xl font-bold sm:text-3xl">
              Admin Dashboard
            </h1>

            <p className="mt-2 text-sm text-white/75">
              Manage clients, business information,
              tax records and documents.
            </p>

            <p className="mt-2 break-all text-xs text-white/65">
              Signed in as: {user.email}
            </p>
          </div>

          <button
            type="button"
            onClick={handleAdminLogout}
            disabled={busy}
            className="cursor-pointer rounded-lg border border-white/30 bg-white/10 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/20 disabled:opacity-50"
          >
            {busyAction === "logout"
              ? "Signing out..."
              : "Logout"}
          </button>
        </div>

        {/* Summary cards */}

        <div className="mb-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {stats.map((stat) => (
            <StatCard
              key={stat.filter}
              label={stat.label}
              value={
                loadingClients || clientListError
                  ? "-"
                  : stat.value
              }
              color={stat.color}
              active={
                statusFilter === stat.filter
              }
              disabled={busy}
              onClick={() =>
                setStatusFilter(stat.filter)
              }
            />
          ))}
        </div>

        {/* Notifications */}

        {(error || message || warning) && (
          <div className="mb-6 space-y-3">
            <AlertMessage message={error} />

            <AlertMessage
              message={message}
              type="success"
            />

            <AlertMessage
              message={warning}
              type="warning"
            />
          </div>
        )}

        {/* Main dashboard layout */}

        <div className="grid min-w-0 gap-6 lg:grid-cols-[300px_minmax(0,1fr)]">

          {/* Clients sidebar */}

          <aside className="min-w-0 self-start rounded-2xl border ae-border-line bg-white p-5 shadow-sm">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-xl font-bold ae-text-navy">
                Clients
              </h2>

              <button
                type="button"
                onClick={startNewClient}
                disabled={busy}
                className={`${PRIMARY_BUTTON} px-3 py-2`}
              >
                + Add Client
              </button>
            </div>

            <label
              htmlFor="client-search"
              className="text-xs font-bold ae-text-steel"
            >
              Search Clients
            </label>

            <input
              id="client-search"
              type="search"
              value={search}
              onChange={(event) =>
                setSearch(event.target.value)
              }
              placeholder="Name, company, EIN..."
              className={INPUT_CLASS}
            />

            <label
              htmlFor="client-status-filter"
              className="mt-4 block text-xs font-bold ae-text-steel"
            >
              Filter by Status
            </label>

            <select
              id="client-status-filter"
              value={statusFilter}
              onChange={(event) =>
                setStatusFilter(event.target.value)
              }
              className={INPUT_CLASS}
            >
              <option value="All">
                All Clients
              </option>

              <option value="Active">
                Active
              </option>

              <option value="Pending">
                Pending
              </option>

              <option value="Inactive">
                Inactive
              </option>
            </select>

            <div className="my-4 flex flex-wrap items-center justify-between gap-2 border-b ae-border-line pb-3">
              <span className="text-xs ae-text-steel">
                {filteredClients.length} client
                {filteredClients.length === 1
                  ? ""
                  : "s"}
              </span>

              <button
                type="button"
                onClick={loadClients}
                disabled={
                  busy || loadingClients
                }
                className="cursor-pointer text-xs font-bold ae-text-orange disabled:opacity-50"
              >
                Refresh
              </button>
            </div>

            {loadingClients ? (
              <LoadingIndicator
                text="Loading clients..."
              />
            ) : clientListError ? (
              <div className="space-y-3">
                <AlertMessage
                  message={clientListError}
                />

                <button
                  type="button"
                  onClick={loadClients}
                  className={`${OUTLINE_BUTTON} w-full`}
                >
                  Try Again
                </button>
              </div>
            ) : filteredClients.length === 0 ? (
              <div className="rounded-xl border border-dashed ae-border-line p-5 text-center">
                <p className="text-sm ae-text-steel">
                  {clients.length === 0
                    ? "No client profiles have been added yet."
                    : "No clients match your search."}
                </p>

                {clients.length > 0 && (
                  <button
                    type="button"
                    onClick={() => {
                      setSearch("");
                      setStatusFilter("All");
                    }}
                    className="mt-3 cursor-pointer text-xs font-bold ae-text-orange"
                  >
                    Clear Filters
                  </button>
                )}
              </div>
            ) : (
              <div className="ae-scrollbar max-h-[420px] space-y-2 overflow-y-auto pr-1 lg:max-h-[600px]">
                {filteredClients.map((client) => (
                  <button
                    key={client.id}
                    type="button"
                    onClick={() =>
                      editClient(client)
                    }
                    disabled={busy}
                    aria-pressed={
                      selectedClient?.id ===
                      client.id
                    }
                    className={`w-full min-w-0 cursor-pointer rounded-xl border p-3 text-left transition disabled:cursor-not-allowed ${
                      selectedClient?.id ===
                      client.id
                        ? "border-[var(--orange)] bg-orange-50"
                        : "ae-border-line hover:bg-slate-50"
                    }`}
                  >
                    <span className="block break-words text-sm font-bold ae-text-navy">
                      {client.company_name ||
                        client.full_name ||
                        "Unnamed Client"}
                    </span>

                    <span className="mt-1 block break-words text-xs ae-text-steel">
                      {client.full_name ||
                        "Owner not added"}
                    </span>

                    <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                      <StatusBadge
                        status={
                          client.company_status
                        }
                      />

                      {client.state && (
                        <span className="text-xs ae-text-steel">
                          {client.state}
                        </span>
                      )}
                    </div>
                  </button>
                ))}
              </div>
            )}
          </aside>

          {/* Client management content */}

          <div className="min-w-0 space-y-6">

            {/* Client information form */}

            <form
              ref={formRef}
              onSubmit={handleSaveClient}
              className="min-w-0 scroll-mt-36 rounded-2xl border ae-border-line bg-white p-5 shadow-sm sm:p-6"
            >
              <div className="mb-5 flex flex-wrap items-start justify-between gap-3">
                <div className="min-w-0">
                  <h2 className="text-xl font-bold ae-text-navy">
                    {selectedClient
                      ? "Edit Client Details"
                      : "Add New Client"}
                  </h2>

                  <p className="mt-1 break-words text-sm ae-text-steel">
                    {selectedClient
                      ? selectedClient.company_name ||
                        selectedClient.full_name ||
                        "Client Information"
                      : "Create a profile for an existing client account."}
                  </p>

                  {isDirty && (
                    <p className="mt-2 text-xs font-semibold text-amber-700">
                      Unsaved changes
                    </p>
                  )}
                </div>

                {selectedClient && (
                  <button
                    type="button"
                    onClick={handleDeleteClient}
                    disabled={busy}
                    className={DELETE_BUTTON}
                  >
                    {busyAction === "delete-client"
                      ? "Deleting..."
                      : "Delete Client"}
                  </button>
                )}
              </div>

              <fieldset
                disabled={busy}
                className="min-w-0 space-y-5 disabled:opacity-70"
              >

                {/* Authentication account */}

                {!selectedClient && (
                  <div className="rounded-xl border border-blue-100 bg-blue-50/50 p-4 sm:p-5">
                    <label
                      htmlFor="client-login-email"
                      className="block text-sm font-bold ae-text-navy"
                    >
                      Client Login Email
                    </label>

                    <input
                      id="client-login-email"
                      type="email"
                      required
                      value={clientEmail}
                      onChange={(event) =>
                        setClientEmail(
                          event.target.value
                        )
                      }
                      placeholder="client@example.com"
                      className={INPUT_CLASS}
                    />

                    <p className="mt-3 text-xs leading-relaxed ae-text-steel">
                      The client's authentication
                      account must already exist under
                      Supabase Authentication &gt; Users.
                      This form connects their account
                      to a client profile.
                    </p>
                  </div>
                )}

                {/* Owner and company details */}

                <FormSection
                  title="Owner & Company Information"
                  description="Information displayed in the client's Company Details section."
                >
                  <FormField
                    label="Owner Name"
                    name="full_name"
                    value={form.full_name}
                    onChange={handleFieldChange}
                    placeholder="Full legal name"
                  />

                  <FormField
                    label="Company Name"
                    name="company_name"
                    value={form.company_name}
                    onChange={handleFieldChange}
                    placeholder="Registered company name"
                  />

                  <FormField
                    label="Phone Number"
                    name="phone"
                    type="tel"
                    value={form.phone}
                    onChange={handleFieldChange}
                    placeholder="+92 300 0000000"
                  />

                  <FormField
                    label="State or Jurisdiction of Formation"
                    name="state"
                    value={form.state}
                    onChange={handleFieldChange}
                    placeholder="e.g. Wyoming or England"
                  />

                  <FormField
                    label="Company Address"
                    name="company_address"
                    value={form.company_address}
                    onChange={handleFieldChange}
                    placeholder="Complete registered business address"
                    textarea
                    fullWidth
                  />
                </FormSection>

                {/* Company registration */}

                <FormSection
                  title="Company Registration"
                  description="Manage company registration details, EIN and current status."
                >
                  <FormField
                    label="EIN Number"
                    name="ein_number"
                    value={form.ein_number}
                    onChange={handleFieldChange}
                    placeholder="XX-XXXXXXX"
                  />

                  <FormField
                    label="Company Status"
                    name="company_status"
                    value={form.company_status}
                    onChange={handleFieldChange}
                    options={statusOptions}
                  />

                  <FormField
                    label="Registration Date"
                    name="registration_date"
                    type="date"
                    value={form.registration_date}
                    onChange={handleFieldChange}
                  />
                </FormSection>

                {/* Company renewal */}

                <FormSection
                  title="Company Renewal"
                  description="Manage recorded company renewal and compliance dates."
                >
                  <FormField
                    label="Renewal Date"
                    name="renewal_date"
                    type="date"
                    value={form.renewal_date}
                    onChange={handleFieldChange}
                  />

                  <FormField
                    label="Renewal Notes (Optional)"
                    name="renewal_notes"
                    value={form.renewal_notes}
                    onChange={handleFieldChange}
                    placeholder="Annual report, registered agent fee or renewal instructions..."
                    textarea
                    fullWidth
                  />
                </FormSection>

                {/* Tax filing information */}

                <FormSection
                  title="Tax Filing Details"
                  description="Manage the client's recorded tax filing requirements."
                >
                  <FormField
                    label="Tax Type to File"
                    name="tax_type"
                    value={form.tax_type}
                    onChange={handleFieldChange}
                    placeholder="Select or enter tax type"
                    list="tax-type-options"
                  />

                  <datalist id="tax-type-options">
                    <option value="Form 5472 + Pro Forma 1120" />
                    <option value="Form 1065 (Partnership Return)" />
                    <option value="Form 1120 (Corporation Return)" />
                    <option value="Schedule C (Form 1040)" />
                    <option value="State Annual Report" />
                    <option value="State Franchise Tax" />
                    <option value="State Sales Tax Return" />
                    <option value="UK Corporation Tax Return" />
                    <option value="UK Confirmation Statement" />
                    <option value="UK VAT Return" />
                  </datalist>

                  <FormField
                    label="Tax Filing Date"
                    name="tax_filing_date"
                    type="date"
                    value={form.tax_filing_date}
                    onChange={handleFieldChange}
                  />

                  <FormField
                    label="Tax Notes (Optional)"
                    name="tax_notes"
                    value={form.tax_notes}
                    onChange={handleFieldChange}
                    placeholder="Required documents, filing instructions or additional information..."
                    textarea
                    fullWidth
                  />
                </FormSection>
              </fieldset>

              {/* Save and reset controls */}

              <div className="mt-5 flex flex-wrap items-center gap-3">
                <button
                  type="submit"
                  disabled={busy}
                  className={NAVY_BUTTON}
                >
                  {busyAction === "save"
                    ? "Saving..."
                    : selectedClient
                    ? "Save Changes"
                    : "Create Client Profile"}
                </button>

                <button
                  type="button"
                  disabled={busy || !isDirty}
                  onClick={() => {
                    if (!confirmDiscardChanges()) {
                      return;
                    }

                    setForm(
                      selectedClient
                        ? formFromClient(
                            selectedClient
                          )
                        : { ...EMPTY_FORM }
                    );

                    setClientEmail("");
                    resetDocumentForm();
                    clearNotifications();
                  }}
                  className={OUTLINE_BUTTON}
                >
                  Reset Form
                </button>
              </div>
            </form>

            {/* Client documents */}

            {selectedClient && (
              <section className="min-w-0 rounded-2xl border ae-border-line bg-white p-5 shadow-sm sm:p-6">
                <div className="mb-5 flex flex-wrap items-start justify-between gap-3">
                  <div className="min-w-0">
                    <h2 className="text-xl font-bold ae-text-navy">
                      Client Documents
                    </h2>

                    <p className="mt-1 text-sm ae-text-steel">
                      Upload and manage documents for{" "}
                      <span className="font-semibold ae-text-navy">
                        {selectedClient.company_name ||
                          selectedClient.full_name ||
                          "this client"}
                      </span>
                      .
                    </p>
                  </div>

                  <span className="rounded-full bg-[var(--navy-pale)] px-3 py-1.5 text-xs font-bold ae-text-navy">
                    {loadingDocuments ||
                    documentListError
                      ? "-"
                      : documents.length}{" "}
                    Documents
                  </span>
                </div>

                {/* Document upload form */}

                <form
                  onSubmit={handleUploadDocument}
                  className="rounded-xl border border-dashed border-slate-300 bg-slate-50 p-4 sm:p-5"
                >
                  <h3 className="mb-4 text-sm font-bold ae-text-navy">
                    Upload New Document
                  </h3>

                  <fieldset
                    disabled={busy}
                    className="min-w-0 space-y-4 disabled:opacity-60"
                  >
                    <label className="block min-w-0 text-sm font-semibold text-slate-700">
                      Document Type

                      <select
                        value={documentType}
                        onChange={(event) =>
                          setDocumentType(
                            event.target.value
                          )
                        }
                        className={INPUT_CLASS}
                      >
                        {DOCUMENT_TYPES.map(
                          (type) => (
                            <option
                              key={type.value}
                              value={type.value}
                            >
                              {type.label}
                            </option>
                          )
                        )}
                      </select>
                    </label>

                    <div className="min-w-0">
                      <label
                        htmlFor="document-file"
                        className="mb-2 block text-sm font-semibold text-slate-700"
                      >
                        Select Document
                      </label>

                      <input
                        id="document-file"
                        key={fileInputKey}
                        type="file"
                        accept=".pdf,.png,.jpg,.jpeg,.webp,.doc,.docx,.xls,.xlsx"
                        onChange={(event) =>
                          setFile(
                            event.target.files?.[0] ||
                              null
                          )
                        }
                        className="block w-full min-w-0 rounded-lg border ae-border-line bg-white p-3 text-xs text-slate-600 file:mr-3 file:cursor-pointer file:rounded-md file:border-0 file:bg-[var(--navy-pale)] file:px-3 file:py-2 file:text-xs file:font-semibold file:text-[var(--navy)]"
                      />

                      <p className="mt-2 text-xs ae-text-steel">
                        PDF, images, Word and Excel
                        documents. Maximum size: 25 MB.
                      </p>
                    </div>

                    {file && (
                      <div className="rounded-lg border ae-border-line bg-white p-3">
                        <p className="break-all text-sm font-semibold ae-text-navy">
                          {file.name}
                        </p>

                        <p className="mt-1 text-xs ae-text-steel">
                          File size:{" "}
                          {(
                            file.size /
                            (1024 * 1024)
                          ).toFixed(2)}{" "}
                          MB
                        </p>
                      </div>
                    )}

                    <button
                      type="submit"
                      disabled={!file || busy}
                      className={PRIMARY_BUTTON}
                    >
                      {busyAction === "upload"
                        ? "Uploading Document..."
                        : "Upload Document"}
                    </button>
                  </fieldset>
                </form>

                {/* Uploaded documents */}

                <div className="mt-6">
                  <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                    <h3 className="font-bold ae-text-navy">
                      Uploaded Documents
                    </h3>

                    <button
                      type="button"
                      disabled={
                        busy || loadingDocuments
                      }
                      onClick={() =>
                        setDocumentsVersion(
                          (version) => version + 1
                        )
                      }
                      className="cursor-pointer text-xs font-bold ae-text-orange disabled:opacity-50"
                    >
                      Refresh
                    </button>
                  </div>

                  {loadingDocuments ? (
                    <LoadingIndicator
                      text="Loading documents..."
                    />
                  ) : documentListError ? (
                    <div className="space-y-3">
                      <AlertMessage
                        message={documentListError}
                      />

                      <button
                        type="button"
                        onClick={() =>
                          setDocumentsVersion(
                            (version) =>
                              version + 1
                          )
                        }
                        className={OUTLINE_BUTTON}
                      >
                        Try Again
                      </button>
                    </div>
                  ) : documents.length === 0 ? (
                    <div className="rounded-xl border border-dashed ae-border-line p-6 text-center">
                      <p className="text-sm font-bold ae-text-navy">
                        No Documents Uploaded
                      </p>

                      <p className="mt-2 text-xs leading-relaxed ae-text-steel">
                        Upload company registration
                        documents, EIN letters or
                        other relevant business files.
                      </p>
                    </div>
                  ) : (
                    <>
                      <label
                        htmlFor="document-search"
                        className="text-xs font-semibold ae-text-steel"
                      >
                        Search Documents
                      </label>

                      <input
                        id="document-search"
                        type="search"
                        value={documentSearch}
                        onChange={(event) =>
                          setDocumentSearch(
                            event.target.value
                          )
                        }
                        placeholder="Search document name or type..."
                        className={`${INPUT_CLASS} mb-4`}
                      />

                      {filteredDocuments.length ===
                      0 ? (
                        <div className="rounded-xl border border-dashed ae-border-line p-5 text-center">
                          <p className="text-sm ae-text-steel">
                            No matching documents found.
                          </p>

                          <button
                            type="button"
                            onClick={() =>
                              setDocumentSearch("")
                            }
                            className="mt-2 cursor-pointer text-xs font-bold ae-text-orange"
                          >
                            Clear Search
                          </button>
                        </div>
                      ) : (
                        <div className="divide-y divide-slate-200">
                          {filteredDocuments.map(
                            (document) => (
                              <DocumentRow
                                key={document.id}
                                document={document}
                                busy={busy}
                                documentAction={
                                  documentAction
                                }
                                onOpen={openDocument}
                                onDelete={
                                  handleDeleteDocument
                                }
                              />
                            )
                          )}
                        </div>
                      )}
                    </>
                  )}
                </div>
              </section>
            )}

            {/* New client document notice */}

            {!selectedClient && (
              <div className="rounded-2xl border ae-border-line bg-white p-5 text-center shadow-sm">
                <h3 className="font-bold ae-text-navy">
                  Client Document Management
                </h3>

                <p className="mt-2 text-sm leading-relaxed ae-text-steel">
                  Select an existing client or save a
                  new client profile to upload and
                  manage their business documents.
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Administrator footer */}

        <div className="mt-6 border-t ae-border-line pt-4 text-center">
          <p className="text-xs ae-text-steel">
            Ammar E-Commerce Client Management System
          </p>
        </div>
      </div>
    </section>
  );
}