"use client";

import { useEffect, useState } from "react";
import styles from "./admin-packages.module.css";
import AdminShell from "@/components/AdminShell";
import {
  getPackageCatalogs,
  addPackageCatalog,
  updatePackageCatalog,
  deletePackageCatalog,
  addPricingPlan,
  updatePricingPlan,
  deletePricingPlan,
  onAdminDataChange,
} from "@/lib/admin-data";

function emptyPlanForm() {
  return { tier: "", price: "", period: "month", description: "", features: "", featured: false };
}

function planToForm(plan) {
  return {
    tier: plan.tier,
    price: plan.price,
    period: plan.period,
    description: plan.description,
    features: (plan.features || []).join("\n"),
    featured: !!plan.featured,
  };
}

export default function PackagesPage() {
  const [catalogs, setCatalogs] = useState([]);
  const [selectedId, setSelectedId] = useState("");
  const [name, setName] = useState("");
  const [visualOrder, setVisualOrder] = useState(0);
  const [description, setDescription] = useState("");
  const [dirty, setDirty] = useState(false);
  const [toast, setToast] = useState("");

  const [deleteCatalogTarget, setDeleteCatalogTarget] = useState(null);
  const [planModal, setPlanModal] = useState(null); // { mode: 'add' | 'edit', plan? }
  const [planForm, setPlanForm] = useState(emptyPlanForm());
  const [deletePlanTarget, setDeletePlanTarget] = useState(null);

  useEffect(() => {
    function refresh() {
      const list = getPackageCatalogs();
      setCatalogs(list);
      setSelectedId((current) => current || (list[0] ? list[0].id : ""));
    }
    refresh();
    return onAdminDataChange(refresh);
  }, []);

  useEffect(() => {
    const catalog = catalogs.find((c) => c.id === selectedId);
    if (!catalog) return;
    setName(catalog.name || "");
    setVisualOrder(catalog.visualOrder ?? 0);
    setDescription(catalog.description || "");
    setDirty(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedId]);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(""), 2600);
    return () => clearTimeout(t);
  }, [toast]);

  const selectedCatalog = catalogs.find((c) => c.id === selectedId);

  function handleSelectCatalog(id) {
    if (dirty) {
      const ok = window.confirm("You have unsaved changes on this package. Discard them and switch?");
      if (!ok) return;
    }
    setSelectedId(id);
  }

  function handleLaunchNew() {
    const created = addPackageCatalog();
    setSelectedId(created.id);
    setToast("New package created");
  }

  function handleSaveCatalog() {
    if (!selectedId) return;
    updatePackageCatalog(selectedId, { name, visualOrder: Number(visualOrder) || 0, description });
    setDirty(false);
    setToast("Package saved successfully");
  }

  function confirmDeleteCatalog() {
    if (!deleteCatalogTarget) return;
    deletePackageCatalog(deleteCatalogTarget.id);
    setDeleteCatalogTarget(null);
    setSelectedId("");
    setToast("Package deleted");
  }

  function openAddPlan() {
    setPlanForm(emptyPlanForm());
    setPlanModal({ mode: "add" });
  }

  function openEditPlan(plan) {
    setPlanForm(planToForm(plan));
    setPlanModal({ mode: "edit", plan });
  }

  function handlePlanFormSubmit(e) {
    e.preventDefault();
    const patch = {
      tier: planForm.tier,
      price: planForm.price,
      period: planForm.period,
      description: planForm.description,
      features: planForm.features.split("\n").map((f) => f.trim()).filter(Boolean),
      featured: planForm.featured,
    };
    if (planModal.mode === "add") {
      addPricingPlan(selectedId, patch);
      setToast("Pricing plan added");
    } else {
      updatePricingPlan(selectedId, planModal.plan.id, patch);
      setToast("Pricing plan updated");
    }
    setPlanModal(null);
  }

  function confirmDeletePlan() {
    if (!deletePlanTarget) return;
    deletePricingPlan(selectedId, deletePlanTarget.id);
    setDeletePlanTarget(null);
    setToast("Pricing plan removed");
  }

  return (
    <AdminShell>
      <main className={styles.container}>
        <header className={styles.header}>
          <div>
            <div className={styles.eyebrows}>
              <span className={styles.eyebrow}>Subscription Management</span>
              <span className={styles.eyebrow}>Dynamic v4.0</span>
            </div>
            <h1 className={styles.title}>Dynamic Packages</h1>
            <p className={styles.subtitle}>Create and manage membership tiers for MailCraft AI.</p>
          </div>
          <button type="button" className={styles.launchBtn} onClick={handleLaunchNew}>
            <span className="material-symbols-outlined" aria-hidden="true">add</span>
            Launch New Package
          </button>
        </header>

        <div className={styles.layout}>
          {/* Active Catalog list */}
          <div className={styles.catalogList}>
            <span className={styles.catalogLabel}>Active Catalog</span>
            {catalogs.length === 0 && (
              <div className={styles.emptyCatalogHint}>No packages yet — launch your first one.</div>
            )}
            {catalogs.map((c) => (
              <button
                key={c.id}
                type="button"
                className={`${styles.catalogCard} ${c.id === selectedId ? styles.catalogCardActive : ""}`}
                onClick={() => handleSelectCatalog(c.id)}
              >
                <div>
                  <div className={styles.catalogCardName}>{c.name}</div>
                  <div className={styles.catalogCardMeta}>{c.plans.length} pricing plan{c.plans.length === 1 ? "" : "s"}</div>
                </div>
                <span className={styles.catalogCardDot} aria-hidden="true" />
              </button>
            ))}
          </div>

          {/* Selected catalog editor */}
          <div className={styles.panel}>
            {!selectedCatalog ? (
              <div className={styles.noCatalogSelected}>
                <span className="material-symbols-outlined" aria-hidden="true">layers</span>
                <p>Select a package on the left, or launch a new one to get started.</p>
              </div>
            ) : (
              <>
                <div className={styles.panelHeader}>
                  <div className={styles.panelHeaderLeft}>
                    <span className={styles.panelIcon} aria-hidden="true">
                      <span className="material-symbols-outlined">layers</span>
                    </span>
                    <div>
                      <div className={styles.panelTitle}>{selectedCatalog.name}</div>
                      <div className={styles.panelSubtitle}>{selectedCatalog.id}</div>
                    </div>
                  </div>
                  <div className={styles.panelHeaderActions}>
                    <button
                      type="button"
                      className={styles.iconDangerBtn}
                      title="Delete package"
                      aria-label="Delete package"
                      onClick={() => setDeleteCatalogTarget(selectedCatalog)}
                    >
                      <span className="material-symbols-outlined" aria-hidden="true">delete</span>
                    </button>
                    <button type="button" className={styles.saveBtn} onClick={handleSaveCatalog}>
                      <span className="material-symbols-outlined" aria-hidden="true">save</span>
                      Save Package
                    </button>
                  </div>
                </div>

                <div className={styles.formRow}>
                  <div className={styles.field}>
                    <label className={styles.label} htmlFor="pkgName">Display Name</label>
                    <input
                      id="pkgName"
                      className={styles.input}
                      value={name}
                      onChange={(e) => { setName(e.target.value); setDirty(true); }}
                    />
                  </div>
                  <div className={styles.field}>
                    <label className={styles.label} htmlFor="pkgOrder">Visual Order</label>
                    <input
                      id="pkgOrder"
                      type="number"
                      className={styles.input}
                      value={visualOrder}
                      onChange={(e) => { setVisualOrder(e.target.value); setDirty(true); }}
                    />
                  </div>
                </div>

                <div className={styles.field} style={{ marginBottom: "1.75rem" }}>
                  <label className={styles.label} htmlFor="pkgDesc">Short Description</label>
                  <textarea
                    id="pkgDesc"
                    className={styles.textarea}
                    placeholder="Description of package"
                    value={description}
                    onChange={(e) => { setDescription(e.target.value); setDirty(true); }}
                  />
                </div>

                <div className={styles.plansSection}>
                  <div className={styles.plansSectionHeader}>
                    <span className={styles.plansSectionTitle}>Stripe Pricing Plans</span>
                    <button type="button" className={styles.addPricingBtn} onClick={openAddPlan}>
                      <span className="material-symbols-outlined" aria-hidden="true">add</span>
                      Add New Pricing
                    </button>
                  </div>

                  {selectedCatalog.plans.length === 0 ? (
                    <div className={styles.emptyPlans}>No pricing plans yet. Add one to get started.</div>
                  ) : (
                    <div className={styles.plansGrid}>
                      {selectedCatalog.plans.map((plan) => {
                        const visibleFeatures = plan.features.slice(0, 3);
                        const moreCount = plan.features.length - visibleFeatures.length;
                        return (
                          <div
                            key={plan.id}
                            className={`${styles.planCard} ${plan.featured ? styles.planCardFeatured : ""}`}
                          >
                            <div className={styles.planCardHeader}>
                              <span className={styles.planIconWrap} aria-hidden="true">
                                <span className="material-symbols-outlined">
                                  {plan.featured ? "workspace_premium" : "schedule"}
                                </span>
                              </span>
                              <div className={styles.planActions}>
                                <button
                                  type="button"
                                  className={styles.planActionBtn}
                                  title="Edit plan"
                                  aria-label={`Edit ${plan.tier}`}
                                  onClick={() => openEditPlan(plan)}
                                >
                                  <span className="material-symbols-outlined">edit</span>
                                </button>
                                <button
                                  type="button"
                                  className={`${styles.planActionBtn} ${styles.planActionBtnDanger}`}
                                  title="Delete plan"
                                  aria-label={`Delete ${plan.tier}`}
                                  onClick={() => setDeletePlanTarget(plan)}
                                >
                                  <span className="material-symbols-outlined">delete</span>
                                </button>
                              </div>
                            </div>

                            <div className={styles.planTierRow}>
                              <span className={styles.planTier}>{plan.tier}</span>
                              {plan.featured && <span className={styles.planFeaturedBadge}>Popular</span>}
                            </div>
                            <div className={styles.planId}>{plan.id}</div>

                            <div className={styles.planPrice}>
                              £{plan.price} <span>/ {plan.period}</span>
                            </div>

                            {plan.description && <p className={styles.planDescription}>{plan.description}</p>}

                            <ul className={styles.planFeatures}>
                              {visibleFeatures.map((f) => (
                                <li key={f}>
                                  <span className="material-symbols-outlined" aria-hidden="true">check_circle</span>
                                  {f}
                                </li>
                              ))}
                            </ul>
                            {moreCount > 0 && (
                              <p className={styles.planFeaturesMore} style={{ marginTop: "0.5rem" }}>
                                + {moreCount} more feature{moreCount === 1 ? "" : "s"}
                              </p>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              </>
            )}
          </div>
        </div>
      </main>

      {/* Add/Edit Pricing Plan Modal */}
      {planModal && (
        <div className={styles.overlay} onClick={() => setPlanModal(null)}>
          <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
            <h2 className={styles.modalTitle}>{planModal.mode === "add" ? "Add Pricing Plan" : "Edit Pricing Plan"}</h2>
            <p className={styles.modalText}>Define the tier name, price, and features shown to users.</p>
            <form className={styles.modalForm} onSubmit={handlePlanFormSubmit}>
              <div className={styles.modalFieldRow}>
                <div className={styles.modalField}>
                  <label className={styles.modalLabel}>Tier Name</label>
                  <input
                    className={styles.modalInput}
                    required
                    placeholder="e.g. Pro"
                    value={planForm.tier}
                    onChange={(e) => setPlanForm((f) => ({ ...f, tier: e.target.value }))}
                  />
                </div>
                <div className={styles.modalField}>
                  <label className={styles.modalLabel}>Billing Period</label>
                  <select
                    className={styles.modalSelect}
                    value={planForm.period}
                    onChange={(e) => setPlanForm((f) => ({ ...f, period: e.target.value }))}
                  >
                    <option value="month">Monthly</option>
                    <option value="year">Yearly</option>
                    <option value="one-time">One-time</option>
                  </select>
                </div>
              </div>

              <div className={styles.modalField}>
                <label className={styles.modalLabel}>Price (£)</label>
                <input
                  type="text"
                  inputMode="decimal"
                  className={styles.modalInput}
                  required
                  placeholder="19"
                  value={planForm.price}
                  onChange={(e) => setPlanForm((f) => ({ ...f, price: e.target.value }))}
                />
              </div>

              <div className={styles.modalField}>
                <label className={styles.modalLabel}>Short Description</label>
                <input
                  className={styles.modalInput}
                  placeholder="For people sending outreach every day."
                  value={planForm.description}
                  onChange={(e) => setPlanForm((f) => ({ ...f, description: e.target.value }))}
                />
              </div>

              <div className={styles.modalField}>
                <label className={styles.modalLabel}>Features (one per line)</label>
                <textarea
                  className={styles.modalTextarea}
                  placeholder={"Unlimited humanizations\nPriority support"}
                  value={planForm.features}
                  onChange={(e) => setPlanForm((f) => ({ ...f, features: e.target.value }))}
                />
              </div>

              <div className={styles.modalCheckboxRow}>
                <input
                  type="checkbox"
                  id="planFeatured"
                  checked={planForm.featured}
                  onChange={(e) => setPlanForm((f) => ({ ...f, featured: e.target.checked }))}
                />
                <label htmlFor="planFeatured">Mark as most popular</label>
              </div>

              <div className={styles.modalActions}>
                <button type="button" className={styles.modalBtnGhost} onClick={() => setPlanModal(null)}>
                  Cancel
                </button>
                <button type="submit" className={styles.modalSubmitBtn}>
                  {planModal.mode === "add" ? "Add Plan" : "Save Changes"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Catalog Confirmation */}
      {deleteCatalogTarget && (
        <div className={styles.overlay} onClick={() => setDeleteCatalogTarget(null)}>
          <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
            <span className={styles.modalIconDanger} aria-hidden="true">
              <span className="material-symbols-outlined">warning</span>
            </span>
            <h2 className={styles.modalTitle}>Delete this package?</h2>
            <p className={styles.modalText}>
              This will permanently remove <strong>{deleteCatalogTarget.name}</strong> and all {deleteCatalogTarget.plans.length} of its pricing plans. This action cannot be undone.
            </p>
            <div className={styles.modalActions}>
              <button type="button" className={styles.modalBtnGhost} onClick={() => setDeleteCatalogTarget(null)}>
                Cancel
              </button>
              <button type="button" className={styles.modalBtnDanger} onClick={confirmDeleteCatalog}>
                Delete Package
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Delete Pricing Plan Confirmation */}
      {deletePlanTarget && (
        <div className={styles.overlay} onClick={() => setDeletePlanTarget(null)}>
          <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
            <span className={styles.modalIconDanger} aria-hidden="true">
              <span className="material-symbols-outlined">warning</span>
            </span>
            <h2 className={styles.modalTitle}>Remove this pricing plan?</h2>
            <p className={styles.modalText}>
              <strong>{deletePlanTarget.tier}</strong> will no longer be offered to users. This action cannot be undone.
            </p>
            <div className={styles.modalActions}>
              <button type="button" className={styles.modalBtnGhost} onClick={() => setDeletePlanTarget(null)}>
                Cancel
              </button>
              <button type="button" className={styles.modalBtnDanger} onClick={confirmDeletePlan}>
                Remove Plan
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
