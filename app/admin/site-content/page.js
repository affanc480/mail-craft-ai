"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./admin-site-content.module.css";
import AdminShell from "@/components/AdminShell";
import { getSitePages, saveSitePage, onAdminDataChange } from "@/lib/admin-data";

// Toolbar buttons are grouped to mirror a standard CMS rich-text editor.
// Every button drives the contentEditable area below via document.execCommand,
// so formatting is genuinely applied (not just decorative icons).
const TOOLBAR_GROUPS = [
  [
    { icon: "format_bold", label: "Bold", command: "bold" },
    { icon: "format_italic", label: "Italic", command: "italic" },
    { icon: "format_underlined", label: "Underline", command: "underline" },
    { icon: "format_strikethrough", label: "Strikethrough", command: "strikeThrough" },
  ],
  [
    { icon: "format_h1", label: "Heading 1", command: "formatBlock", value: "H1" },
    { icon: "format_h2", label: "Heading 2", command: "formatBlock", value: "H2" },
    { icon: "format_h3", label: "Heading 3", command: "formatBlock", value: "H3" },
  ],
  [
    { icon: "format_list_bulleted", label: "Bullet list", command: "insertUnorderedList" },
    { icon: "format_list_numbered", label: "Numbered list", command: "insertOrderedList" },
    { icon: "format_quote", label: "Quote", command: "formatBlock", value: "BLOCKQUOTE" },
    { icon: "horizontal_rule", label: "Divider", command: "insertHorizontalRule" },
  ],
  [
    { icon: "format_align_left", label: "Align left", command: "justifyLeft" },
    { icon: "format_align_center", label: "Align center", command: "justifyCenter" },
    { icon: "format_align_right", label: "Align right", command: "justifyRight" },
    { icon: "format_align_justify", label: "Justify", command: "justifyFull" },
  ],
];

const TABLE_HTML =
  "<table><tbody><tr><th>Column A</th><th>Column B</th></tr><tr><td>Row 1</td><td>Row 1</td></tr><tr><td>Row 2</td><td>Row 2</td></tr></tbody></table><p><br></p>";

export default function SiteContentPage() {
  const [pages, setPages] = useState([]);
  const [selectedId, setSelectedId] = useState("");
  const [displayTitle, setDisplayTitle] = useState("");
  const [dirty, setDirty] = useState(false);
  const [toast, setToast] = useState("");

  const editorRef = useRef(null);

  useEffect(() => {
    function refresh() {
      const list = getSitePages();
      setPages(list);
      setSelectedId((current) => current || (list[0] ? list[0].id : ""));
    }
    refresh();
    return onAdminDataChange(refresh);
  }, []);

  // Load the selected page's title + HTML into the form/editor. Only runs
  // when the selection changes (or the page count changes), so it never
  // clobbers the contentEditable DOM — and the caret — while typing.
  useEffect(() => {
    const page = pages.find((p) => p.id === selectedId);
    if (!page) return;
    setDisplayTitle(page.displayTitle || "");
    if (editorRef.current) {
      editorRef.current.innerHTML = page.content || "";
    }
    setDirty(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedId, pages.length]);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(""), 2600);
    return () => clearTimeout(t);
  }, [toast]);

  const selectedPage = pages.find((p) => p.id === selectedId);

  function handleSelectPage(e) {
    const nextId = e.target.value;
    if (dirty) {
      const ok = window.confirm("You have unsaved changes on this page. Discard them and switch pages?");
      if (!ok) return;
    }
    setSelectedId(nextId);
  }

  function handleTitleChange(e) {
    setDisplayTitle(e.target.value);
    setDirty(true);
  }

  function exec(command, value) {
    editorRef.current?.focus();
    document.execCommand(command, false, value ?? null);
    setDirty(true);
  }

  function handleLink() {
    const url = window.prompt("Link URL");
    if (!url) return;
    exec("createLink", url);
  }

  function handleImage() {
    const url = window.prompt("Image URL");
    if (!url) return;
    exec("insertImage", url);
  }

  function handleHighlight() {
    exec("hiliteColor", "#fef08a");
  }

  function handleInsertTable() {
    exec("insertHTML", TABLE_HTML);
  }

  function handleClearFormatting() {
    exec("removeFormat");
    exec("formatBlock", "P");
  }

  function handleSave() {
    if (!selectedId) return;
    const content = editorRef.current ? editorRef.current.innerHTML : "";
    saveSitePage(selectedId, { displayTitle, content });
    setDirty(false);
    setToast("Page saved successfully");
  }

  return (
    <AdminShell>
      <main className={styles.container}>
        <header className={styles.header}>
          <div>
            <h1 className={styles.title}>Manage Pages</h1>
            <p className={styles.subtitle}>Edit content for your website&rsquo;s public pages.</p>
          </div>
          <span className={`${styles.pageStatus} ${dirty ? styles.pageStatusUnsaved : ""}`}>
            <span className={styles.pageStatusDot} aria-hidden="true" />
            {dirty ? "Unsaved changes" : selectedPage ? `Last saved ${selectedPage.updatedAt}` : ""}
          </span>
        </header>

        <div className={styles.card}>
          <div className={styles.formRow}>
            <div className={styles.field}>
              <label className={styles.label} htmlFor="pageName">Page Name</label>
              <select id="pageName" className={styles.select} value={selectedId} onChange={handleSelectPage}>
                {pages.map((p) => (
                  <option key={p.id} value={p.id}>{p.name}</option>
                ))}
              </select>
            </div>
            <div className={styles.field}>
              <label className={styles.label} htmlFor="displayTitle">Display Title</label>
              <input
                id="displayTitle"
                type="text"
                className={styles.input}
                value={displayTitle}
                onChange={handleTitleChange}
              />
            </div>
          </div>

          <span className={styles.editorLabel}>Page Content</span>
          <div className={styles.editorShell}>
            <div className={styles.toolbar} role="toolbar" aria-label="Formatting">
              {TOOLBAR_GROUPS.map((group, gi) => (
                <span key={gi} className={styles.toolbarGroup}>
                  {group.map((btn) => (
                    <button
                      key={btn.label}
                      type="button"
                      className={styles.toolbarBtn}
                      title={btn.label}
                      aria-label={btn.label}
                      onMouseDown={(e) => e.preventDefault()}
                      onClick={() => exec(btn.command, btn.value)}
                    >
                      <span className="material-symbols-outlined" aria-hidden="true">{btn.icon}</span>
                    </button>
                  ))}
                  {gi < TOOLBAR_GROUPS.length - 1 && <span className={styles.toolbarDivider} aria-hidden="true" />}
                </span>
              ))}

              <span className={styles.toolbarDivider} aria-hidden="true" />
              <span className={styles.toolbarGroup}>
                <button type="button" className={styles.toolbarBtn} title="Insert link" aria-label="Insert link" onMouseDown={(e) => e.preventDefault()} onClick={handleLink}>
                  <span className="material-symbols-outlined" aria-hidden="true">link</span>
                </button>
                <button type="button" className={styles.toolbarBtn} title="Insert image" aria-label="Insert image" onMouseDown={(e) => e.preventDefault()} onClick={handleImage}>
                  <span className="material-symbols-outlined" aria-hidden="true">image</span>
                </button>
                <button type="button" className={styles.toolbarBtn} title="Highlight" aria-label="Highlight text" onMouseDown={(e) => e.preventDefault()} onClick={handleHighlight}>
                  <span className="material-symbols-outlined" aria-hidden="true">ink_highlighter</span>
                </button>
                <button type="button" className={styles.toolbarBtn} title="Clear formatting" aria-label="Clear formatting" onMouseDown={(e) => e.preventDefault()} onClick={handleClearFormatting}>
                  <span className="material-symbols-outlined" aria-hidden="true">format_clear</span>
                </button>
              </span>

              <span className={styles.toolbarDivider} aria-hidden="true" />
              <span className={styles.toolbarGroup}>
                <button type="button" className={styles.toolbarBtn} title="Insert table" aria-label="Insert table" onMouseDown={(e) => e.preventDefault()} onClick={handleInsertTable}>
                  <span className="material-symbols-outlined" aria-hidden="true">table</span>
                </button>
              </span>

              <span className={styles.toolbarDivider} aria-hidden="true" />
              <span className={styles.toolbarGroup}>
                <button type="button" className={styles.toolbarBtn} title="Undo" aria-label="Undo" onMouseDown={(e) => e.preventDefault()} onClick={() => exec("undo")}>
                  <span className="material-symbols-outlined" aria-hidden="true">undo</span>
                </button>
                <button type="button" className={styles.toolbarBtn} title="Redo" aria-label="Redo" onMouseDown={(e) => e.preventDefault()} onClick={() => exec("redo")}>
                  <span className="material-symbols-outlined" aria-hidden="true">redo</span>
                </button>
              </span>
            </div>

            <div
              ref={editorRef}
              className={styles.editorContent}
              contentEditable
              suppressContentEditableWarning
              data-placeholder="Start writing this page's content…"
              onInput={() => setDirty(true)}
            />
          </div>

          <div className={styles.footerBar}>
            {selectedPage && (
              <span className={styles.updatedHint}>Page: {selectedPage.name} · ID: {selectedPage.id}</span>
            )}
            <button type="button" className={styles.saveBtn} onClick={handleSave}>
              <span className="material-symbols-outlined" aria-hidden="true">save</span>
              Save Page
            </button>
          </div>
        </div>
      </main>

      {toast && (
        <div className={styles.toast} role="status">
          <span className="material-symbols-outlined" aria-hidden="true">check_circle</span>
          {toast}
        </div>
      )}
    </AdminShell>
  );
}
