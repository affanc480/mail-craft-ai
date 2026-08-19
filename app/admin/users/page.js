"use client";

import { useEffect, useMemo, useState } from "react";
import styles from "./admin-users.module.css";
import AdminShell from "@/components/AdminShell";
import {
  getManagedUsers,
  addManagedUser,
  updateManagedUser,
  deleteManagedUser,
  onAdminDataChange,
} from "@/lib/admin-data";

const PAGE_SIZE = 6;

function statusBadgeClass(status) {
  if (status === "Active") return styles.badgeActive;
  if (status === "Suspended") return styles.badgeSuspended;
  return styles.badgeInactive;
}

function roleBadgeClass(role) {
  return role === "Admin" ? styles.badgeAdmin : styles.badgeUser;
}

function emptyForm() {
  return { name: "", email: "", role: "User", status: "Active" };
}

export default function ManageUsersPage() {
  const [users, setUsers] = useState([]);
  const [query, setQuery] = useState("");
  const [roleFilter, setRoleFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [sortKey, setSortKey] = useState("createdDate");
  const [sortDir, setSortDir] = useState("desc");
  const [page, setPage] = useState(1);

  const [addOpen, setAddOpen] = useState(false);
  const [form, setForm] = useState(emptyForm());
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [toast, setToast] = useState("");

  useEffect(() => {
    function refresh() {
      setUsers(getManagedUsers());
    }
    refresh();
    return onAdminDataChange(refresh);
  }, []);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(""), 2600);
    return () => clearTimeout(t);
  }, [toast]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    let list = users.filter((u) => {
      const matchesQuery = !q || u.name.toLowerCase().includes(q) || u.email.toLowerCase().includes(q) || u.id.toLowerCase().includes(q);
      const matchesRole = roleFilter === "All" || u.role === roleFilter;
      const matchesStatus = statusFilter === "All" || u.status === statusFilter;
      return matchesQuery && matchesRole && matchesStatus;
    });

    list = [...list].sort((a, b) => {
      const av = a[sortKey] ?? "";
      const bv = b[sortKey] ?? "";
      const cmp = String(av).localeCompare(String(bv));
      return sortDir === "asc" ? cmp : -cmp;
    });

    return list;
  }, [users, query, roleFilter, statusFilter, sortKey, sortDir]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const pageSafe = Math.min(page, totalPages);
  const pageItems = filtered.slice((pageSafe - 1) * PAGE_SIZE, pageSafe * PAGE_SIZE);

  function toggleSort(key) {
    if (sortKey === key) {
      setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    } else {
      setSortKey(key);
      setSortDir("asc");
    }
    setPage(1);
  }

  function handleAddUser(e) {
    e.preventDefault();
    addManagedUser({ ...form });
    setAddOpen(false);
    setForm(emptyForm());
    setToast("User added successfully");
  }

  function handleToggleActive(user) {
    const next = user.status === "Active" ? "Inactive" : "Active";
    updateManagedUser(user.id, { status: next });
    setToast(next === "Active" ? "User activated" : "User deactivated");
  }

  function confirmDelete() {
    if (!deleteTarget) return;
    deleteManagedUser(deleteTarget.id);
    setDeleteTarget(null);
    setToast("User deleted");
  }

  const sortIcon = (key) =>
    sortKey === key ? (sortDir === "asc" ? "arrow_upward" : "arrow_downward") : "unfold_more";

  return (
    <AdminShell>
      <main className={styles.container}>
        <header className={styles.header}>
          <div>
            <h1 className={styles.title}>Manage Users</h1>
            <p className={styles.subtitle}>Search, filter, and manage every account on the platform.</p>
          </div>
        </header>

        <div className={styles.toolbar}>
          <div className={styles.searchBox}>
            <span className="material-symbols-outlined" aria-hidden="true">search</span>
            <input
              type="text"
              placeholder="Search by name, email, or ID…"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setPage(1);
              }}
            />
          </div>

          <select
            className={styles.filterSelect}
            value={roleFilter}
            onChange={(e) => {
              setRoleFilter(e.target.value);
              setPage(1);
            }}
            aria-label="Filter by role"
          >
            <option value="All">All Roles</option>
            <option value="User">User</option>
            <option value="Admin">Admin</option>
          </select>

          <select
            className={styles.filterSelect}
            value={statusFilter}
            onChange={(e) => {
              setStatusFilter(e.target.value);
              setPage(1);
            }}
            aria-label="Filter by status"
          >
            <option value="All">All Statuses</option>
            <option value="Active">Active</option>
            <option value="Inactive">Inactive</option>
            <option value="Suspended">Suspended</option>
          </select>

          <button type="button" className={styles.addUserBtn} onClick={() => setAddOpen(true)}>
            <span className="material-symbols-outlined" aria-hidden="true">person_add</span>
            Add User
          </button>
        </div>

        <div className={styles.tableCard}>
          {pageItems.length === 0 ? (
            <div className={styles.emptyState}>
              <span className={`material-symbols-outlined ${styles.emptyStateIcon}`} aria-hidden="true">
                group_off
              </span>
              <p>No users match your search or filters.</p>
            </div>
          ) : (
            <>
              <div className={styles.tableScroll}>
                <table className={styles.table}>
                  <thead>
                    <tr>
                      <th>User ID</th>
                      <th>
                        <button type="button" onClick={() => toggleSort("name")} style={{ all: "unset", cursor: "pointer", display: "inline-flex", alignItems: "center", gap: "0.25rem" }}>
                          Name <span className="material-symbols-outlined" style={{ fontSize: "0.95rem" }}>{sortIcon("name")}</span>
                        </button>
                      </th>
                      <th>Email</th>
                      <th>Role</th>
                      <th>Status</th>
                      <th>
                        <button type="button" onClick={() => toggleSort("createdDate")} style={{ all: "unset", cursor: "pointer", display: "inline-flex", alignItems: "center", gap: "0.25rem" }}>
                          Created <span className="material-symbols-outlined" style={{ fontSize: "0.95rem" }}>{sortIcon("createdDate")}</span>
                        </button>
                      </th>
                      <th>Last Login</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {pageItems.map((u) => (
                      <tr key={u.id}>
                        <td className={styles.cellMuted}>{u.id}</td>
                        <td>
                          <div className={styles.avatarCell}>
                            <span className={styles.avatarCircle} aria-hidden="true">
                              {u.name.trim().charAt(0).toUpperCase()}
                            </span>
                            <span className={styles.cellPrimary}>{u.name}</span>
                          </div>
                        </td>
                        <td className={styles.cellMuted}>{u.email}</td>
                        <td><span className={`${styles.badge} ${roleBadgeClass(u.role)}`}>{u.role}</span></td>
                        <td><span className={`${styles.badge} ${statusBadgeClass(u.status)}`}>{u.status}</span></td>
                        <td className={styles.cellMuted}>{u.createdDate}</td>
                        <td className={styles.cellMuted}>{u.lastLogin}</td>
                        <td>
                          <div className={styles.rowActions}>
                            <button type="button" className={styles.iconActionBtn} title="View" aria-label={`View ${u.name}`}>
                              <span className="material-symbols-outlined">visibility</span>
                            </button>
                            <button
                              type="button"
                              className={styles.iconActionBtn}
                              title={u.status === "Active" ? "Deactivate" : "Activate"}
                              aria-label={`${u.status === "Active" ? "Deactivate" : "Activate"} ${u.name}`}
                              onClick={() => handleToggleActive(u)}
                            >
                              <span className="material-symbols-outlined">
                                {u.status === "Active" ? "toggle_on" : "toggle_off"}
                              </span>
                            </button>
                            <button type="button" className={styles.iconActionBtn} title="Edit" aria-label={`Edit ${u.name}`}>
                              <span className="material-symbols-outlined">edit</span>
                            </button>
                            <button
                              type="button"
                              className={`${styles.iconActionBtn} ${styles.iconActionBtnDanger}`}
                              title="Delete"
                              aria-label={`Delete ${u.name}`}
                              onClick={() => setDeleteTarget(u)}
                            >
                              <span className="material-symbols-outlined">delete</span>
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className={styles.pagination}>
                <span className={styles.paginationInfo}>
                  Showing {(pageSafe - 1) * PAGE_SIZE + 1}–{Math.min(pageSafe * PAGE_SIZE, filtered.length)} of {filtered.length} users
                </span>
                <div className={styles.paginationControls}>
                  <button type="button" className={styles.pageBtn} disabled={pageSafe === 1} onClick={() => setPage((p) => p - 1)}>
                    <span className="material-symbols-outlined" style={{ fontSize: "1rem" }}>chevron_left</span>
                  </button>
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
                    <button
                      key={n}
                      type="button"
                      className={`${styles.pageBtn} ${n === pageSafe ? styles.pageBtnActive : ""}`}
                      onClick={() => setPage(n)}
                    >
                      {n}
                    </button>
                  ))}
                  <button type="button" className={styles.pageBtn} disabled={pageSafe === totalPages} onClick={() => setPage((p) => p + 1)}>
                    <span className="material-symbols-outlined" style={{ fontSize: "1rem" }}>chevron_right</span>
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      </main>

      {/* Add User Modal */}
      {addOpen && (
        <div className={styles.overlay} onClick={() => setAddOpen(false)}>
          <div className={`${styles.modal} ${styles.modalWide}`} onClick={(e) => e.stopPropagation()}>
            <h2 className={styles.modalTitle}>Add User</h2>
            <p className={styles.modalText}>Create a new account. They&rsquo;ll be added to Manage Users immediately.</p>
            <form className={styles.modalForm} onSubmit={handleAddUser}>
              <div className={styles.modalField}>
                <label className={styles.modalLabel}>Full Name</label>
                <input
                  className={styles.modalInput}
                  required
                  value={form.name}
                  onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                />
              </div>
              <div className={styles.modalField}>
                <label className={styles.modalLabel}>Email</label>
                <input
                  type="email"
                  className={styles.modalInput}
                  required
                  value={form.email}
                  onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                />
              </div>
              <div className={styles.modalFieldRow}>
                <div className={styles.modalField}>
                  <label className={styles.modalLabel}>Role</label>
                  <select
                    className={styles.modalSelect}
                    value={form.role}
                    onChange={(e) => setForm((f) => ({ ...f, role: e.target.value }))}
                  >
                    <option value="User">User</option>
                    <option value="Admin">Admin</option>
                  </select>
                </div>
                <div className={styles.modalField}>
                  <label className={styles.modalLabel}>Status</label>
                  <select
                    className={styles.modalSelect}
                    value={form.status}
                    onChange={(e) => setForm((f) => ({ ...f, status: e.target.value }))}
                  >
                    <option value="Active">Active</option>
                    <option value="Inactive">Inactive</option>
                  </select>
                </div>
              </div>
              <div className={styles.modalActions}>
                <button type="button" className={styles.modalBtnGhost} onClick={() => setAddOpen(false)}>
                  Cancel
                </button>
                <button type="submit" className={styles.modalSubmitBtn}>Add User</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deleteTarget && (
        <div className={styles.overlay} onClick={() => setDeleteTarget(null)}>
          <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
            <span className={styles.modalIconDanger} aria-hidden="true">
              <span className="material-symbols-outlined">warning</span>
            </span>
            <h2 className={styles.modalTitle}>Delete this user?</h2>
            <p className={styles.modalText}>
              This will permanently remove <strong>{deleteTarget.name}</strong> ({deleteTarget.email}) from the platform. This action cannot be undone.
            </p>
            <div className={styles.modalActions}>
              <button type="button" className={styles.modalBtnGhost} onClick={() => setDeleteTarget(null)}>
                Cancel
              </button>
              <button type="button" className={styles.modalBtnDanger} onClick={confirmDelete}>
                Delete User
              </button>
            </div>
          </div>
        </div>
      )}

      {toast && (
        <div className={styles.toast} role="status">
          <span className="material-symbols-outlined" aria-hidden="true">check_circle</span>
          {toast}
        </div>
      )}
    </AdminShell>
  );
}
