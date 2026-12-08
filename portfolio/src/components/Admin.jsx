import { useEffect, useState } from 'react';
import { portfolioApi } from '../api/portfolioApi';
import { EXPERIENCES, PROJECTS, SKILLS } from '../data/portfolioData';
import { getSafeWebUrl } from '../utils/getSafeWebUrl';

const COLLECTIONS = [
  {
    key: 'projects',
    label: 'Projects',
    singular: 'Project',
    defaults: PROJECTS,
    fields: [
      { name: 'title', label: 'Title', required: true },
      { name: 'description', label: 'Description', multiline: true },
      { name: 'tags', label: 'Technologies (comma separated)' },
      { name: 'image', label: 'Project image', required: true, upload: true },
      { name: 'liveUrl', label: 'Live URL', type: 'url' },
      { name: 'repoUrl', label: 'Repository URL' },
      { name: 'featured', label: 'Featured project', checkbox: true },
    ],
  },
  {
    key: 'experience',
    label: 'Experience',
    singular: 'Experience',
    defaults: EXPERIENCES,
    fields: [
      { name: 'period', label: 'Period', required: true },
      { name: 'role', label: 'Role', required: true },
      { name: 'description', label: 'Description', multiline: true },
      { name: 'highlights', label: 'Highlights (one per line)', multiline: true },
    ],
  },
  {
    key: 'skills',
    label: 'Skills',
    singular: 'Skill',
    defaults: SKILLS,
    fields: [
      { name: 'name', label: 'Name', required: true },
      { name: 'image', label: 'Skill image', upload: true },
    ],
  },
];

const blankForm = (collection) =>
  Object.fromEntries(collection.fields.map(({ name, checkbox }) => [name, checkbox ? false : '']));

function formFromItem(collection, item) {
  const form = blankForm(collection);
  for (const { name } of collection.fields) {
    const value = item[name];
    if (name === 'tags' || name === 'highlights') {
      form[name] = Array.isArray(value) ? value.join(name === 'tags' ? ', ' : '\n') : '';
    } else {
      form[name] = value ?? '';
    }
  }
  return form;
}

function payloadFromForm(collection, form) {
  const payload = { ...form };
  if (collection.key === 'projects') {
    payload.tags = form.tags.split(',').map((tag) => tag.trim()).filter(Boolean);
  }
  if (collection.key === 'experience') {
    payload.highlights = form.highlights.split('\n').map((line) => line.trim()).filter(Boolean);
  }
  return payload;
}

function payloadFromDefault(item) {
  return Object.fromEntries(
    Object.entries(item).filter(([key]) => key !== '_id' && key !== 'id')
  );
}

async function fetchCollections() {
  const entries = await Promise.all(
    COLLECTIONS.map(async ({ key }) => [key, await portfolioApi.list(key)])
  );
  return Object.fromEntries(entries);
}

export default function Admin() {
  const [secret, setSecret] = useState('');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isChecking, setIsChecking] = useState(() =>
    Boolean(sessionStorage.getItem('adminSecret'))
  );
  const [collections, setCollections] = useState({});
  const [activeCollection, setActiveCollection] = useState(COLLECTIONS[0].key);
  const [form, setForm] = useState(blankForm(COLLECTIONS[0]));
  const [editingId, setEditingId] = useState('');
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState({ type: '', message: '' });

  useEffect(() => {
    const savedSecret = sessionStorage.getItem('adminSecret');
    if (!savedSecret) return;

    portfolioApi
      .verifyAdmin(savedSecret)
      .then(fetchCollections)
      .then((savedCollections) => {
        setCollections(savedCollections);
        setSecret(savedSecret);
        setIsAuthenticated(true);
      })
      .catch((error) => {
        sessionStorage.removeItem('adminSecret');
        setStatus({ type: 'error', message: error.message });
      })
      .finally(() => setIsChecking(false));
  }, []);

  const collection = COLLECTIONS.find(({ key }) => key === activeCollection);
  const items = collections[activeCollection] || [];
  const previewImageUrl = getSafeWebUrl(form.image);

  const handleLogin = async (event) => {
    event.preventDefault();
    setBusy(true);
    setStatus({ type: '', message: '' });
    try {
      await portfolioApi.verifyAdmin(secret);
      setCollections(await fetchCollections());
      sessionStorage.setItem('adminSecret', secret);
      setIsAuthenticated(true);
    } catch (error) {
      setStatus({ type: 'error', message: error.message });
    } finally {
      setBusy(false);
      setIsChecking(false);
    }
  };

  const handleLogout = () => {
    sessionStorage.removeItem('adminSecret');
    setSecret('');
    setIsAuthenticated(false);
    setCollections({});
    setStatus({ type: '', message: '' });
  };

  const resetForm = () => {
    setForm(blankForm(collection));
    setEditingId('');
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setBusy(true);
    setStatus({ type: '', message: '' });
    try {
      const missingField = collection.fields.find(
        ({ name, required }) => required && !form[name]?.trim()
      );
      if (missingField) throw new Error(`${missingField.label} is required.`);

      const payload = payloadFromForm(collection, form);
      const savedItem = editingId
        ? await portfolioApi.update(activeCollection, editingId, payload, secret)
        : await portfolioApi.create(activeCollection, payload, secret);

      setCollections((current) => ({
        ...current,
        [activeCollection]: editingId
          ? current[activeCollection].map((item) =>
              item._id === editingId ? savedItem : item
            )
          : [...(current[activeCollection] || []), savedItem],
      }));
      setStatus({
        type: 'success',
        message: `${collection.label} ${editingId ? 'updated' : 'created'}.`,
      });
      resetForm();
    } catch (error) {
      setStatus({ type: 'error', message: error.message });
    } finally {
      setBusy(false);
    }
  };

  const handleImageUpload = async (event) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;

    setBusy(true);
    setStatus({ type: '', message: '' });
    try {
      const uploadedImage = await portfolioApi.uploadImage(file, secret);
      setForm((current) => ({ ...current, image: uploadedImage.url }));
      setStatus({ type: 'success', message: 'Image uploaded to Cloudinary.' });
    } catch (error) {
      setStatus({ type: 'error', message: error.message });
    } finally {
      setBusy(false);
    }
  };

  const handleDelete = async (item) => {
    const itemName = item.title || item.role || item.name;
    if (!window.confirm(`Delete "${itemName}"? This cannot be undone.`)) return;

    setBusy(true);
    setStatus({ type: '', message: '' });
    try {
      await portfolioApi.remove(activeCollection, item._id, secret);
      setCollections((current) => ({
        ...current,
        [activeCollection]: current[activeCollection].filter(
          (entry) => entry._id !== item._id
        ),
      }));
      if (editingId === item._id) resetForm();
      setStatus({ type: 'success', message: `${collection.label} deleted.` });
    } catch (error) {
      setStatus({ type: 'error', message: error.message });
    } finally {
      setBusy(false);
    }
  };

  const importDefaults = async () => {
    setBusy(true);
    setStatus({ type: '', message: '' });
    try {
      const importedItems = await Promise.all(
        collection.defaults.map((item) =>
          portfolioApi.create(
            activeCollection,
            payloadFromDefault(item),
            secret
          )
        )
      );
      setCollections((current) => ({ ...current, [activeCollection]: importedItems }));
      setStatus({ type: 'success', message: `Default ${collection.label.toLowerCase()} imported.` });
    } catch (error) {
      setStatus({ type: 'error', message: error.message });
      setCollections(await fetchCollections());
    } finally {
      setBusy(false);
    }
  };

  if (isChecking) {
    return <main className="min-h-screen bg-[#0c0c0c] p-8 text-gray-400">Checking admin access…</main>;
  }

  if (!isAuthenticated) {
    return (
      <main className="min-h-screen bg-[#0c0c0c] px-6 py-20 text-gray-200">
        <form onSubmit={handleLogin} className="mx-auto max-w-md rounded-2xl border border-white/10 bg-[#141414] p-8">
          <a href="/" className="text-sm text-accent-dark hover:text-accent">← Back to portfolio</a>
          <h1 className="mb-2 mt-8 font-bebas text-5xl">ADMIN ACCESS</h1>
          <p className="mb-6 text-sm text-gray-400">Enter the admin secret configured on the server.</p>
          <label className="mb-2 block text-xs uppercase tracking-widest text-gray-400" htmlFor="admin-secret">Admin secret</label>
          <input
            id="admin-secret"
            type="password"
            autoComplete="current-password"
            required
            value={secret}
            onChange={(event) => setSecret(event.target.value)}
            className="mb-5 w-full rounded-lg border border-white/10 bg-black/30 p-3 outline-none focus:border-accent-dark"
          />
          <button type="submit" disabled={busy} className="w-full rounded-full bg-accent px-5 py-3 font-bold text-black disabled:opacity-50">
            {busy ? 'Checking…' : 'Sign in'}
          </button>
          {status.message && <p role="alert" className="mt-4 text-sm text-red-400">{status.message}</p>}
        </form>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#0c0c0c] px-6 py-10 text-gray-200 md:px-10">
      <div className="mx-auto max-w-6xl">
        <header className="mb-10 flex flex-wrap items-center justify-between gap-4">
          <div>
            <a href="/" className="text-sm text-accent-dark hover:text-accent">← View portfolio</a>
            <h1 className="mt-3 font-bebas text-5xl">PORTFOLIO ADMIN</h1>
            <p className="text-sm text-gray-500">Manage projects, experience, and skills.</p>
          </div>
          <button type="button" onClick={handleLogout} className="rounded-full border border-white/15 px-5 py-2 text-sm hover:border-accent-dark">
            Sign out
          </button>
        </header>

        <div className="mb-8 flex flex-wrap gap-3" role="tablist" aria-label="Portfolio sections">
          {COLLECTIONS.map(({ key, label }) => (
            <button
              key={key}
              type="button"
              role="tab"
              aria-selected={activeCollection === key}
              onClick={() => {
                setActiveCollection(key);
                setForm(blankForm(COLLECTIONS.find((item) => item.key === key)));
                setEditingId('');
                setStatus({ type: '', message: '' });
              }}
              className={`rounded-full border px-5 py-2 text-sm transition ${
                activeCollection === key
                  ? 'border-accent-dark bg-accent-dark/10 text-accent'
                  : 'border-white/10 text-gray-400 hover:border-white/30'
              }`}
            >
              {label} ({collections[key]?.length ?? 0})
            </button>
          ))}
        </div>

        {status.message && (
          <p role={status.type === 'error' ? 'alert' : 'status'} className={`mb-6 text-sm ${status.type === 'error' ? 'text-red-400' : 'text-green-400'}`}>
            {status.message}
          </p>
        )}

        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(320px,0.8fr)]">
          <section className="rounded-2xl border border-white/10 bg-[#141414] p-6">
            <div className="mb-5 flex items-center justify-between gap-4">
              <h2 className="font-serif-display text-2xl">{collection.label}</h2>
              {items.length === 0 && collection.defaults.length > 0 && (
                <button type="button" disabled={busy} onClick={importDefaults} className="text-right text-xs text-accent-dark underline decoration-white/20 underline-offset-4 hover:text-accent disabled:opacity-50">
                  Import current defaults
                </button>
              )}
            </div>
            <div className="space-y-3">
              {items.map((item) => (
                <article key={item._id} className="flex items-start justify-between gap-4 rounded-xl border border-white/5 bg-black/20 p-4">
                  <div className="min-w-0">
                    <h3 className="font-medium">{item.title || item.role || item.name}</h3>
                    <p className="mt-1 truncate text-sm text-gray-500">
                      {item.period || item.tags?.join(', ') || item.description || item.image}
                    </p>
                  </div>
                  <div className="flex shrink-0 gap-3 text-xs">
                    <button type="button" disabled={busy} onClick={() => {
                      setEditingId(item._id);
                      setForm(formFromItem(collection, item));
                    }} className="text-accent-dark hover:text-accent disabled:opacity-50">Edit</button>
                    <button type="button" disabled={busy} onClick={() => handleDelete(item)} className="text-red-400 hover:text-red-300 disabled:opacity-50">Delete</button>
                  </div>
                </article>
              ))}
              {items.length === 0 && <p className="py-6 text-sm text-gray-500">No {collection.label.toLowerCase()} saved yet.</p>}
            </div>
          </section>

          <form onSubmit={handleSubmit} className="h-fit rounded-2xl border border-white/10 bg-[#141414] p-6">
            <h2 className="mb-5 font-serif-display text-2xl">{editingId ? 'Edit' : 'Add'} {collection.singular}</h2>
            <div className="space-y-4">
              {collection.fields.map(({ name, label, multiline, checkbox, required, type, upload }) => (
                <label key={name} className={`block text-xs uppercase tracking-widest text-gray-400 ${checkbox ? 'flex items-center gap-3' : ''}`}>
                  {checkbox ? (
                    <>
                      <input type="checkbox" checked={Boolean(form[name])} onChange={(event) => setForm((current) => ({ ...current, [name]: event.target.checked }))} className="accent-accent-dark" />
                      {label}
                    </>
                  ) : (
                    <>
                      {label}
                      {upload ? (
                        <div className="mt-2">
                          <input
                            type="file"
                            accept="image/jpeg,image/png,image/webp,image/gif"
                            disabled={busy}
                            onChange={handleImageUpload}
                            className="w-full rounded-lg border border-white/10 bg-black/30 p-3 text-sm normal-case tracking-normal text-gray-200 file:mr-3 file:rounded-full file:border-0 file:bg-accent file:px-3 file:py-1.5 file:font-semibold file:text-black"
                          />
                          <p className="mt-2 text-xs normal-case tracking-normal text-gray-500">
                            JPG, PNG, WebP, or GIF; maximum 5 MB.
                            {form.image ? ' Image ready to save.' : required ? ' Upload an image before saving.' : ''}
                          </p>
                          {previewImageUrl ? (
                            <img
                              src={previewImageUrl}
                              alt="Selected image preview"
                              className="mt-3 h-28 w-40 rounded-lg border border-white/10 object-cover"
                            />
                          ) : form.image ? (
                            <p className="mt-3 text-xs normal-case tracking-normal text-red-400">
                              This image path is not a web URL. Upload the image again.
                            </p>
                          ) : null}
                        </div>
                      ) : multiline ? (
                        <textarea
                          required={required}
                          rows={name === 'description' ? 4 : 3}
                          value={form[name]}
                          onChange={(event) => setForm((current) => ({ ...current, [name]: event.target.value }))}
                          className="mt-2 w-full rounded-lg border border-white/10 bg-black/30 p-3 text-sm normal-case tracking-normal text-gray-200 outline-none focus:border-accent-dark"
                        />
                      ) : (
                        <input
                          required={required}
                          type={type || 'text'}
                          value={form[name]}
                          onChange={(event) => setForm((current) => ({ ...current, [name]: event.target.value }))}
                          className="mt-2 w-full rounded-lg border border-white/10 bg-black/30 p-3 text-sm normal-case tracking-normal text-gray-200 outline-none focus:border-accent-dark"
                        />
                      )}
                    </>
                  )}
                </label>
              ))}
            </div>
            <div className="mt-6 flex gap-3">
              <button type="submit" disabled={busy} className="rounded-full bg-accent px-5 py-2.5 text-sm font-bold text-black disabled:opacity-50">
                {busy ? 'Saving…' : editingId ? 'Save changes' : 'Create'}
              </button>
              {editingId && <button type="button" onClick={resetForm} className="rounded-full border border-white/15 px-5 py-2.5 text-sm hover:border-white/30">Cancel</button>}
            </div>
          </form>
        </div>
      </div>
    </main>
  );
}
