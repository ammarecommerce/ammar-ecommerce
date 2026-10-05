import { useEffect, useState } from "react";
import { supabase } from "../lib/supabase";

const emptyForm = {
  full_name: "",
  company_name: "",
  company_address: "",
  ein_number: "",
  company_status: "Active",
  renewal_date: "",
  tax_filing_date: "",
};

function formFromClient(client) {
  return {
    full_name: client.full_name || "",
    company_name: client.company_name || "",
    company_address: client.company_address || "",
    ein_number: client.ein_number || "",
    company_status: client.company_status || "Pending",
    renewal_date: client.renewal_date || "",
    tax_filing_date: client.tax_filing_date || "",
  };
}

function formatDate(value) {
  if (!value) return "—";
  return new Date(value).toLocaleDateString();
}

export default function AdminDashboard({ user, onLogout }) {
  const [clients, setClients] = useState([]);
  const [selectedClient, setSelectedClient] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [clientEmail, setClientEmail] = useState("");
  const [documents, setDocuments] = useState([]);
  const [file, setFile] = useState(null);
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
      .select("id, file_name, storage_path, uploaded_at")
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
    setError("");
    setMessage("");
  }

  function editClient(client) {
    setSelectedClient(client);
    setForm(formFromClient(client));
    setClientEmail("");
    setFile(null);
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
        company_address: form.company_address.trim() || null,
        ein_number: form.ein_number.trim() || null,
        company_status: form.company_status,
        renewal_date: form.renewal_date || null,
        tax_filing_date: form.tax_filing_date || null,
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
          uploaded_by: user.id,
        });

      if (recordError) {
        await supabase.storage
          .from("client-documents")
          .remove([storagePath]);
        throw recordError;
      }

      setFile(null);
      event.target.reset();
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

    setError(err.message || "Document open nahi ho saka.");
  }

    setError("");

    try {
      const options = download ? { download: document.file_name } : undefined;

      const { data, error } = await supabase.storage
        .from("client-documents")
        .createSignedUrl(document.storage_path, 60, options);

      if (error) throw error;

      if (download) {
        const link = document.createElement("a");
        link.href = data.signedUrl;
        link.download = document.file_name;
        link.rel = "noopener";
        document.body.appendChild(link);
        link.click();
        link.remove();
      } else if (previewWindow) {
        previewWindow.location.href = data.signedUrl;
      }
    } catch (err) {
      if (previewWindow) previewWindow.close();
      setError(err.message || "Document could not be opened.");
    }
  }

  return (
    <section className="min-h-[70vh] bg-slate-50 px-4 py-10">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">
              Admin Panel
            </h1>
            <p className="mt-2 text-slate-600">Signed in as {user.email}</p>
          </div>

          <button
            onClick={onLogout}
            className="rounded-lg bg-slate-900 px-5 py-3 font-semibold text-white"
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
          <aside className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="mb-4 flex items-center justify-between gap-2">
              <h2 className="text-xl font-semibold text-slate-900">Clients</h2>
              <button
                onClick={startNewClient}
                className="rounded-lg bg-orange-600 px-3 py-2 text-sm font-semibold text-white"
              >
                Add Client
              </button>
            </div>

            {loadingClients ? (
              <p className="text-slate-600">Loading clients...</p>
            ) : clients.length === 0 ? (
              <p className="text-slate-600">No client profiles added yet.</p>
            ) : (
              <div className="space-y-2">
                {clients.map((client) => (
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

          <main className="space-y-6">
            <form
              onSubmit={handleSaveClient}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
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
                    className="rounded-lg border border-red-200 px-4 py-2 text-sm font-semibold text-red-700 disabled:opacity-50"
                  >
                    Delete Client
                  </button>
                )}
              </div>

              {!selectedClient && (
                <div className="mb-4">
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
                    Client ka account pehle Supabase Authentication → Users mein
                    hona chahiye.
                  </p>
                </div>
              )}

              <div className="grid gap-4 sm:grid-cols-2">
                <label className="text-sm font-medium text-slate-700">
                  Full Name
                  <input
                    name="full_name"
                    value={form.full_name}
                    onChange={handleFieldChange}
                    className="mt-1 w-full rounded-lg border border-slate-300 p-3"
                  />
                </label>

                <label className="text-sm font-medium text-slate-700">
                  Company Name
                  <input
                    name="company_name"
                    value={form.company_name}
                    onChange={handleFieldChange}
                    className="mt-1 w-full rounded-lg border border-slate-300 p-3"
                  />
                </label>

                <label className="text-sm font-medium text-slate-700 sm:col-span-2">
                  Company Address
                  <textarea
                    name="company_address"
                    rows="2"
                    value={form.company_address}
                    onChange={handleFieldChange}
                    className="mt-1 w-full rounded-lg border border-slate-300 p-3"
                  />
                </label>

                <label className="text-sm font-medium text-slate-700">
                  Company EIN Number
                  <input
                    name="ein_number"
                    value={form.ein_number}
                    onChange={handleFieldChange}
                    className="mt-1 w-full rounded-lg border border-slate-300 p-3"
                  />
                </label>

                <label className="text-sm font-medium text-slate-700">
                  Company Status
                  <select
                    name="company_status"
                    value={form.company_status}
                    onChange={handleFieldChange}
                    className="mt-1 w-full rounded-lg border border-slate-300 p-3"
                  >
                    <option>Active</option>
                    <option>Pending</option>
                    <option>Inactive</option>
                  </select>
                </label>

                <label className="text-sm font-medium text-slate-700">
                  Company Renewal Date
                  <input
                    type="date"
                    name="renewal_date"
                    value={form.renewal_date}
                    onChange={handleFieldChange}
                    className="mt-1 w-full rounded-lg border border-slate-300 p-3"
                  />
                </label>

                <label className="text-sm font-medium text-slate-700">
                  Tax Filing Date
                  <input
                    type="date"
                    name="tax_filing_date"
                    value={form.tax_filing_date}
                    onChange={handleFieldChange}
                    className="mt-1 w-full rounded-lg border border-slate-300 p-3"
                  />
                </label>
              </div>

              <button
                type="submit"
                disabled={saving}
                className="mt-5 rounded-lg bg-slate-900 px-5 py-3 font-semibold text-white disabled:opacity-50"
              >
                {saving ? "Saving..." : "Save Client"}
              </button>
            </form>

            {selectedClient && (
              <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <h2 className="text-xl font-semibold text-slate-900">
                  Client Documents
                </h2>

                <form
                  onSubmit={handleUploadDocument}
                  className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center"
                >
                  <input
                    type="file"
                    onChange={(event) => setFile(event.target.files?.[0] || null)}
                    className="block w-full text-sm text-slate-600"
                  />
                  <button
                    type="submit"
                    disabled={uploading}
                    className="rounded-lg bg-orange-600 px-4 py-3 font-semibold text-white disabled:opacity-50"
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
                        <div>
                          <p className="font-medium text-slate-900">
                            {document.file_name}
                          </p>
                          <p className="mt-1 text-sm text-slate-500">
                            Uploaded {formatDate(document.uploaded_at)}
                          </p>
                        </div>

                        <div className="flex gap-3">
                          <button
                            type="button"
                            onClick={() => openDocument(document)}
                            className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700"
                          >
                            View
                          </button>
                          <button
                            type="button"
                            onClick={() => openDocument(document, true)}
                            className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white"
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