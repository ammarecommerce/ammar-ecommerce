import { useEffect, useState } from "react";
import { supabase } from "../lib/supabase";

const emptyForm = {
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
  { value: "articles", label: "Articles of Organization" },
  { value: "ein", label: "EIN Document" },
  { value: "other", label: "Other Document" },
];

function documentTypeLabel(value) {
  return (
    DOCUMENT_TYPES.find((type) => type.value === value)?.label ||
    "Other Document"
  );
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
    registration_date: client.registration_date || "",
    renewal_date: client.renewal_date || "",
    renewal_notes: client.renewal_notes || "",
    tax_type: client.tax_type || "",
    tax_filing_date: client.tax_filing_date || "",
    tax_notes: client.tax_notes || "",
  };
}

function formatDate(value) {
  if (!value) return "—";
  const date = new Date(`${String(value).slice(0, 10)}T00:00:00`);
  if (Number.isNaN(date.getTime())) return "—";
  return date.toLocaleDateString(undefined, {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

const inputClass =
  "mt-1 w-full rounded-lg border border-slate-300 p-3 text-slate-900 focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-200";

function FormSection({ title, description, children }) {
  return (
    <div className="rounded-xl border border-slate-200 p-4 sm:p-5">
      <h3 className="font-semibold text-slate-900">{title}</h3>
      {description && (
        <p className="mt-1 text-sm text-slate-500">{description}</p>
      )}
      <div className="mt-4 grid gap-4 sm:grid-cols-2">{children}</div>
    </div>
  );
}

export default function AdminDashboard({ user, onLogout }) {
  const [clients, setClients] = useState([]);
  const [selectedClient, setSelectedClient] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [clientEmail, setClientEmail] = useState("");
  const [documents, setDocuments] = useState([]);
  const [file, setFile] = useState(null);
  const [documentType, setDocumentType] = useState("articles");
  const [fileInputKey, setFileInputKey] = useState(0);
  const [search, setSearch] = useState("");
  const [loadingClients, setLoadingClients] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  async function loadClients() {
    setLoadingClients(true);
    setError("");

    const { data, error } = await supabase
      .from("client_profiles")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      setError(error.message);
      setClients([]);
    } else {
      setClients(data || []);
    }

    setLoadingClients(false);
  }

  async function loadDocuments(clientId) {
    const { data, error } = await supabase
      .from("client_documents")
      .select("*")
      .eq("client_id", clientId)
      .order("uploaded_at", { ascending: false });

    if (error) {
      setError(error.message);
      setDocuments([]);
      return;
    }

    setDocuments(data || []);
  }

  useEffect(() => {
    loadClients();
  }, []);

  useEffect(() => {
    if (selectedClient?.id) {
      loadDocuments(selectedClient.id);
    } else {
      setDocuments([]);
    }
  }, [selectedClient?.id]);

  function startNewClient() {
    setSelectedClient(null);
    setForm(emptyForm);
    setClientEmail("");
    setDocuments([]);
    setFile(null);
    setFileInputKey((key) => key + 1);
    setError("");
    setMessage("");
  }

  function editClient(client) {
    setSelectedClient(client);
    setForm(formFromClient(client));
    setClientEmail("");
    setFile(null);
    setFileInputKey((key) => key + 1);
    setError("");
    setMessage("");
  }

  function handleFieldChange(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  }

  async function handleSaveClient(event) {
    event.preventDefault();
    setSaving(true);
    setError("");
    setMessage("");

    try {
      const values = {
        full_name: form.full_name.trim() || null,
        company_name: form.company_name.trim() || null,
        phone: form.phone.trim() || null,
        company_address: form.company_address.trim() || null,
        state: form.state.trim() || null,
        ein_number: form.ein_number.trim() || null,
        company_status: form.company_status,
        registration_date: form.registration_date || null,
        renewal_date: form.renewal_date || null,
        renewal_notes: form.renewal_notes.trim() || null,
        tax_type: form.tax_type.trim() || null,
        tax_filing_date: form.tax_filing_date || null,
        tax_notes: form.tax_notes.trim() || null,
        updated_at: new Date().toISOString(),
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
        if (!clientEmail.trim()) {
          throw new Error("Please enter the client's login email.");
        }

        const { data: authUserId, error: lookupError } = await supabase.rpc(
          "admin_get_user_id_by_email",
          { target_email: clientEmail.trim() }
        );

        if (lookupError) throw lookupError;

        if (!authUserId) {
          throw new Error(
            "No Supabase account was found for this email. Create or invite the client in Authentication → Users first."
          );
        }

        result = await supabase
          .from("client_profiles")
          .insert({ ...values, auth_user_id: authUserId })
          .select()
          .single();
      }

      if (result.error) throw result.error;

      setSelectedClient(result.data);
      setForm(formFromClient(result.data));
      setClientEmail("");
      setMessage("Client details saved.");
      await loadClients();
    } catch (err) {
      setError(err.message || "Client details could not be saved.");
    } finally {
      setSaving(false);
    }
  }

  async function handleDeleteClient() {
    if (!selectedClient) return;

    const confirmed = window.confirm(
      "Are you sure you want to delete this client's details and linked documents?"
    );

    if (!confirmed) return;

    setSaving(true);
    setError("");
    setMessage("");

    try {
      const { data: clientDocs, error: docsError } = await supabase
        .from("client_documents")
        .select("storage_path")
        .eq("client_id", selectedClient.id);

      if (docsError) throw docsError;

      if (clientDocs?.length) {
        const paths = clientDocs.map((doc) => doc.storage_path);
        const { error: storageError } = await supabase.storage
          .from("client-documents")
          .remove(paths);

        if (storageError) throw storageError;
      }

      const { error: deleteError } = await supabase
        .from("client_profiles")
        .delete()
        .eq("id", selectedClient.id);

      if (deleteError) throw deleteError;

      setSelectedClient(null);
      setForm(emptyForm);
      setDocuments([]);
      setMessage("Client details and linked documents deleted.");
      await loadClients();
    } catch (err) {
      setError(err.message || "Client could not be deleted.");
    } finally {
      setSaving(false);
    }
  }

  async function handleUploadDocument(event) {
    event.preventDefault();

    if (!selectedClient) {
      setError("Please select a client first.");
      return;
    }

    if (!file) {
      setError("Please select a file to upload.");
      return;
    }

    if (file.size > 25 * 1024 * 1024) {
      setError("File size must be less than 25 MB.");
      return;
    }

    setUploading(true);
    setError("");
    setMessage("");

    const safeFileName = file.name.replace(/[^a-zA-Z0-9._-]/g, "_");
    const storagePath =
      `${selectedClient.id}/${crypto.randomUUID()}-${safeFileName}`;

    try {
      const { error: uploadError } = await supabase.storage
        .from("client-documents")
        .upload(storagePath, file, {
          upsert: false,
          contentType: file.type || undefined,
        });

      if (uploadError) throw uploadError;

      const { error: recordError } = await supabase
        .from("client_documents")
        .insert({
          client_id: selectedClient.id,
          file_name: file.name,
          storage_path: storagePath,
          document_type: documentType,
          uploaded_by: user.id,
        });

      if (recordError) {
        await supabase.storage
          .from("client-documents")
          .remove([storagePath]);
        throw recordError;
      }

      setFile(null);
      setFileInputKey((key) => key + 1);
      setMessage("Document uploaded.");
      await loadDocuments(selectedClient.id);
    } catch (err) {
      setError(err.message || "Document could not be uploaded.");
    } finally {
      setUploading(false);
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
    }
  }

  const filteredClients = clients.filter((client) => {
    const term = search.trim().toLowerCase();
    if (!term) return true;

    return [client.company_name, client.full_name, client.ein_number, client.phone]
      .filter(Boolean)
      .some((value) => String(value).toLowerCase().includes(term));
  });

  return (
    <section className="min-h-[70vh] bg-slate-50 px-4 py-6 sm:py-10">
      <div className="mx-auto max-w-6xl">
        <div className="mb-6 flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:flex-row sm:items-center sm:justify-between">
          <div className="min-w-0">
            <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">
              Admin Panel
            </h1>
            <p className="mt-1 break-words text-sm text-slate-600">
              Signed in as {user.email}
            </p>
          </div>

          <button
            onClick={onLogout}
            className="rounded-lg bg-slate-900 px-5 py-3 text-sm font-semibold text-white hover:bg-slate-800"
          >
            Logout
          </button>
        </div>

        {error && (
          <p role="alert" className="mb-4 rounded-lg bg-red-50 p-3 text-red-700">
            {error}
          </p>
        )}

        {message && (
          <p role="status" className="mb-4 rounded-lg bg-green-50 p-3 text-green-700">
            {message}
          </p>
        )}

        <div className="grid gap-6 lg:grid-cols-[320px_1fr]">
          {/* Clients list */}
          <aside className="self-start rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="mb-4 flex items-center justify-between gap-2">
              <h2 className="text-xl font-semibold text-slate-900">Clients</h2>
              <button
                onClick={startNewClient}
                className="rounded-lg bg-orange-600 px-3 py-2 text-sm font-semibold text-white hover:bg-orange-700"
              >
                Add Client
              </button>
            </div>

            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search name, company, EIN..."
              className="mb-4 w-full rounded-lg border border-slate-300 p-3 text-sm"
            />

            {loadingClients ? (
              <p className="text-slate-600">Loading clients...</p>
            ) : clients.length === 0 ? (
              <p className="text-slate-600">No client profiles added yet.</p>
            ) : filteredClients.length === 0 ? (
              <p className="text-slate-600">No clients match your search.</p>
            ) : (
              <div className="max-h-[420px] space-y-2 overflow-y-auto pr-1 lg:max-h-[600px]">
                {filteredClients.map((client) => (
                  <button
                    key={client.id}
                    onClick={() => editClient(client)}
                    className={`w-full rounded-xl border p-3 text-left ${
                      selectedClient?.id === client.id
                        ? "border-orange-500 bg-orange-50"
                        : "border-slate-200 hover:bg-slate-50"
                    }`}
                  >
                    <span className="block font-medium text-slate-900">
                      {client.company_name || client.full_name || "Unnamed client"}
                    </span>
                    <span className="mt-1 block text-sm text-slate-500">
                      {client.full_name || "Name not added"}
                    </span>
                  </button>
                ))}
              </div>
            )}
          </aside>

          <main className="min-w-0 space-y-6">
            {/* Client form */}
            <form
              onSubmit={handleSaveClient}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6"
            >
              <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                <h2 className="text-xl font-semibold text-slate-900">
                  {selectedClient ? "Edit Client Details" : "Add Client Details"}
                </h2>

                {selectedClient && (
                  <button
                    type="button"
                    onClick={handleDeleteClient}
                    disabled={saving}
                    className="rounded-lg border border-red-200 px-4 py-2 text-sm font-semibold text-red-700 hover:bg-red-50 disabled:opacity-50"
                  >
                    Delete Client
                  </button>
                )}
              </div>

              <div className="space-y-5">
                {!selectedClient && (
                  <div className="rounded-xl border border-slate-200 p-4 sm:p-5">
                    <label className="mb-1 block text-sm font-medium text-slate-700">
                      Client Login Email
                    </label>
                    <input
                      type="email"
                      required
                      value={clientEmail}
                      onChange={(event) => setClientEmail(event.target.value)}
                      placeholder="client@example.com"
                      className="w-full rounded-lg border border-slate-300 p-3"
                    />
                    <p className="mt-1 text-sm text-slate-500">
                      The client's account must already exist under Supabase
                      Authentication → Users.
                    </p>
                  </div>
                )}

                <FormSection
                  title="Owner & Company"
                  description="Basic information shown in the client's Company Details tab."
                >
                  <label className="text-sm font-medium text-slate-700">
                    Owner Name
                    <input
                      name="full_name"
                      value={form.full_name}
                      onChange={handleFieldChange}
                      className={inputClass}
                    />
                  </label>

                  <label className="text-sm font-medium text-slate-700">
                    Company Name
                    <input
                      name="company_name"
                      value={form.company_name}
                      onChange={handleFieldChange}
                      className={inputClass}
                    />
                  </label>

                  <label className="text-sm font-medium text-slate-700">
                    Phone Number
                    <input
                      type="tel"
                      name="phone"
                      value={form.phone}
                      onChange={handleFieldChange}
                      placeholder="+1 555 000 0000"
                      className={inputClass}
                    />
                  </label>

                  <label className="text-sm font-medium text-slate-700">
                    State of Formation
                    <input
                      name="state"
                      value={form.state}
                      onChange={handleFieldChange}
                      placeholder="e.g. Wyoming"
                      className={inputClass}
                    />
                  </label>

                  <label className="text-sm font-medium text-slate-700 sm:col-span-2">
                    Company Address
                    <textarea
                      name="company_address"
                      rows="2"
                      value={form.company_address}
                      onChange={handleFieldChange}
                      className={inputClass}
                    />
                  </label>
                </FormSection>

                <FormSection
                  title="Registration"
                  description="EIN, status and registration date."
                >
                  <label className="text-sm font-medium text-slate-700">
                    EIN Number
                    <input
                      name="ein_number"
                      value={form.ein_number}
                      onChange={handleFieldChange}
                      placeholder="XX-XXXXXXX"
                      className={inputClass}
                    />
                  </label>

                  <label className="text-sm font-medium text-slate-700">
                    Company Status
                    <select
                      name="company_status"
                      value={form.company_status}
                      onChange={handleFieldChange}
                      className={inputClass}
                    >
                      <option>Active</option>
                      <option>Pending</option>
                      <option>Inactive</option>
                    </select>
                  </label>

                  <label className="text-sm font-medium text-slate-700">
                    Registration Date
                    <input
                      type="date"
                      name="registration_date"
                      value={form.registration_date}
                      onChange={handleFieldChange}
                      className={inputClass}
                    />
                  </label>
                </FormSection>

                <FormSection
                  title="LLC Renewal"
                  description="Shown in the client's Tax & Renewal tab."
                >
                  <label className="text-sm font-medium text-slate-700">
                    Renewal Date
                    <input
                      type="date"
                      name="renewal_date"
                      value={form.renewal_date}
                      onChange={handleFieldChange}
                      className={inputClass}
                    />
                  </label>

                  <label className="text-sm font-medium text-slate-700 sm:col-span-2">
                    Renewal Note (optional)
                    <textarea
                      name="renewal_notes"
                      rows="2"
                      value={form.renewal_notes}
                      onChange={handleFieldChange}
                      placeholder="e.g. Annual report and registered agent fee are due."
                      className={inputClass}
                    />
                  </label>
                </FormSection>

                <FormSection
                  title="Tax Details"
                  description="Tell the client which tax to file and by when."
                >
                  <label className="text-sm font-medium text-slate-700">
                    Tax Type to File
                    <input
                      name="tax_type"
                      list="tax-type-options"
                      value={form.tax_type}
                      onChange={handleFieldChange}
                      placeholder="Select or type"
                      className={inputClass}
                    />
                    <datalist id="tax-type-options">
                      <option value="Form 5472 + Pro Forma 1120" />
                      <option value="Form 1065 (Partnership Return)" />
                      <option value="Form 1120 (Corporation Return)" />
                      <option value="Schedule C (Form 1040)" />
                      <option value="State Annual Report" />
                      <option value="State Franchise Tax" />
                    </datalist>
                  </label>

                  <label className="text-sm font-medium text-slate-700">
                    Tax Filing Date
                    <input
                      type="date"
                      name="tax_filing_date"
                      value={form.tax_filing_date}
                      onChange={handleFieldChange}
                      className={inputClass}
                    />
                  </label>

                  <label className="text-sm font-medium text-slate-700 sm:col-span-2">
                    Tax Note (optional)
                    <textarea
                      name="tax_notes"
                      rows="2"
                      value={form.tax_notes}
                      onChange={handleFieldChange}
                      placeholder="e.g. Please share your bank statements before filing."
                      className={inputClass}
                    />
                  </label>
                </FormSection>
              </div>

              <button
                type="submit"
                disabled={saving}
                className="mt-5 rounded-lg bg-slate-900 px-5 py-3 font-semibold text-white hover:bg-slate-800 disabled:opacity-50"
              >
                {saving ? "Saving..." : "Save Client"}
              </button>
            </form>

            {/* Documents */}
            {selectedClient && (
              <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
                <h2 className="text-xl font-semibold text-slate-900">
                  Client Documents
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Choose the document type so it appears in the right section
                  of the client's dashboard.
                </p>

                <form
                  onSubmit={handleUploadDocument}
                  className="mt-4 grid gap-3 sm:grid-cols-[200px_1fr_auto] sm:items-end"
                >
                  <label className="text-sm font-medium text-slate-700">
                    Document Type
                    <select
                      value={documentType}
                      onChange={(event) => setDocumentType(event.target.value)}
                      className={inputClass}
                    >
                      {DOCUMENT_TYPES.map((type) => (
                        <option key={type.value} value={type.value}>
                          {type.label}
                        </option>
                      ))}
                    </select>
                  </label>

                  <input
                    key={fileInputKey}
                    type="file"
                    onChange={(event) => setFile(event.target.files?.[0] || null)}
                    className="block w-full text-sm text-slate-600"
                  />

                  <button
                    type="submit"
                    disabled={uploading}
                    className="rounded-lg bg-orange-600 px-4 py-3 font-semibold text-white hover:bg-orange-700 disabled:opacity-50"
                  >
                    {uploading ? "Uploading..." : "Upload Document"}
                  </button>
                </form>

                {documents.length === 0 ? (
                  <p className="mt-5 text-slate-600">
                    No documents uploaded for this client yet.
                  </p>
                ) : (
                  <div className="mt-5 divide-y divide-slate-200">
                    {documents.map((document) => (
                      <div
                        key={document.id}
                        className="flex flex-col gap-3 py-4 sm:flex-row sm:items-center sm:justify-between"
                      >
                        <div className="min-w-0">
                          <p className="break-words font-medium text-slate-900">
                            {document.file_name}
                          </p>
                          <p className="mt-1 text-sm text-slate-500">
                            <span className="mr-2 rounded-full bg-slate-100 px-2 py-0.5 text-xs font-semibold text-slate-700">
                              {documentTypeLabel(document.document_type)}
                            </span>
                            Uploaded {formatDate(document.uploaded_at)}
                          </p>
                        </div>

                        <div className="flex gap-3">
                          <button
                            type="button"
                            onClick={() => openDocument(document)}
                            className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
                          >
                            View
                          </button>
                          <button
                            type="button"
                            onClick={() => openDocument(document, true)}
                            className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-800"
                          >
                            Download
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </section>
            )}
          </main>
        </div>
      </div>
    </section>
  );
}