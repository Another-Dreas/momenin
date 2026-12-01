;(function () {
  function escapeHtml(str) {
    if (str === null || str === undefined) return "";
    const div = document.createElement("div");
    div.textContent = String(str);
    return div.innerHTML;
  }

  function getToastContainer() {
    let container = document.getElementById("toast-container");
    if (!container) {
      container = document.querySelector(".toast-container");
    }
    if (!container) {
      container = document.createElement("div");
      container.id = "toast-container";
      container.className = "toast-container";
      document.body.appendChild(container);
    }
    return container;
  }

  function showToast(message, type = "info") {
    const container = getToastContainer();
    const el = document.createElement("div");
    el.className = `toast ${type}`;
    
    let iconSvg = "";
    if (type === "success") {
      iconSvg = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M20 6L9 17l-5-5"/></svg>';
    } else if (type === "error" || type === "danger") {
      iconSvg = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>';
    } else if (type === "warning") {
      iconSvg = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>';
    } else {
      iconSvg = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>';
    }

    el.innerHTML = `
      <div style="display:flex;align-items:center;gap:10px;">
        ${iconSvg}
        <span>${escapeHtml(message)}</span>
      </div>
      <button class="toast-close" aria-label="Tutup notifikasi">&times;</button>
    `;

    const closeBtn = el.querySelector(".toast-close");
    closeBtn.addEventListener("click", () => el.remove());

    container.appendChild(el);
    setTimeout(() => {
      if (el.parentNode) el.remove();
    }, 4500);
  }

  function openDialog({ title, bodyHTML, onConfirm, confirmLabel = "Konfirmasi", cancelLabel = "Batal", isDanger = false }) {
    const existing = document.getElementById("active-dialog-overlay");
    if (existing) existing.remove();

    const overlay = document.createElement("div");
    overlay.id = "active-dialog-overlay";
    overlay.className = "dialog-overlay open";
    overlay.setAttribute("role", "dialog");
    overlay.setAttribute("aria-modal", "true");

    overlay.innerHTML = `
      <div class="dialog">
        <div class="dialog-header">
          <h3 class="dialog-title">${escapeHtml(title)}</h3>
          <button class="dialog-close" data-action="cancel" aria-label="Tutup dialog">&times;</button>
        </div>
        <div class="dialog-body">${bodyHTML || ""}</div>
        <div class="dialog-footer">
          <button class="btn btn-secondary btn-sm" data-action="cancel">${escapeHtml(cancelLabel)}</button>
          <button class="btn ${isDanger ? 'btn-danger' : 'btn-primary'} btn-sm" data-action="confirm">${escapeHtml(confirmLabel)}</button>
        </div>
      </div>
    `;

    document.body.appendChild(overlay);

    const close = () => overlay.remove();

    overlay.querySelectorAll('[data-action="cancel"]').forEach(btn => {
      btn.addEventListener("click", close);
    });

    const confirmBtn = overlay.querySelector('[data-action="confirm"]');
    if (confirmBtn) {
      confirmBtn.addEventListener("click", () => {
        if (onConfirm) {
          const result = onConfirm();
          if (result !== false) close();
        } else {
          close();
        }
      });
    }

    overlay.addEventListener("click", (e) => {
      if (e.target === overlay) close();
    });

    const keyHandler = (e) => {
      if (e.key === "Escape") {
        close();
        document.removeEventListener("keydown", keyHandler);
      }
    };
    document.addEventListener("keydown", keyHandler);
  }

  function formatRupiah(amount) {
    if (!Number.isFinite(amount)) return "Rp 0";
    return "Rp " + Math.round(amount).toLocaleString("id-ID");
  }

  function formatDate(dateStr, includeTime = false) {
    if (!dateStr) return "-";
    const d = new Date(dateStr);
    if (Number.isNaN(d.getTime())) return dateStr;
    const options = { year: "numeric", month: "short", day: "numeric" };
    if (includeTime) {
      options.hour = "2-digit";
      options.minute = "2-digit";
    }
    return d.toLocaleDateString("id-ID", options);
  }

  function formatBytes(bytes) {
    if (!Number.isFinite(bytes) || bytes <= 0) return "0 GB";
    const gib = bytes / (1024 * 1024 * 1024);
    if (gib >= 1) {
      return (Number.isInteger(gib) ? gib : gib.toFixed(1)) + " GB";
    }
    const mib = bytes / (1024 * 1024);
    if (mib >= 1) {
      return (Number.isInteger(mib) ? mib : mib.toFixed(1)) + " MB";
    }
    return Math.round(bytes / 1024) + " KB";
  }

  // Interactive Payment Checkout Modal
  function openCheckoutModal({ orderId, invoiceNumber, title, amountIdr, customerName, onPaid, onSuccess }) {
    const existing = document.getElementById("active-checkout-modal");
    if (existing) existing.remove();

    const overlay = document.createElement("div");
    overlay.id = "active-checkout-modal";
    overlay.className = "dialog-overlay open";
    overlay.setAttribute("role", "dialog");
    overlay.setAttribute("aria-modal", "true");

    const formattedAmount = formatRupiah(amountIdr);
    const codeId = orderId || invoiceNumber || `INV-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
    const doneCallback = onPaid || onSuccess;

    const METHOD_LABELS = {
      bca: "BCA Virtual Account",
      mandiri: "Mandiri Virtual Account",
      qris: "QRIS",
      cc: "Kartu Kredit / Debit"
    };

    overlay.innerHTML = `
      <div class="dialog checkout-dialog">
        <div class="dialog-header">
          <div>
            <span style="font-size:0.75rem;font-weight:600;letter-spacing:0.08em;text-transform:uppercase;color:var(--c-accent);">Pembayaran Resmi</span>
            <h3 class="dialog-title" style="margin-top:2px;">Konfirmasi &amp; Selesaikan Transaksi</h3>
          </div>
          <button type="button" class="dialog-close" data-action="cancel" aria-label="Tutup">&times;</button>
        </div>
        <div class="dialog-body" id="checkout-modal-body" style="padding:24px;">
          <!-- Detail Pesanan -->
          <div style="background:#FFFFFF;border:1px solid #E5DFDC;border-radius:10px;padding:18px;margin-bottom:20px;">
            <div style="display:flex;justify-content:space-between;gap:12px;margin-bottom:8px;font-size:0.9rem;">
              <span style="color:var(--c-muted);">No. Pesanan / Invoice:</span>
              <strong>${escapeHtml(codeId)}</strong>
            </div>
            <div style="display:flex;justify-content:space-between;gap:12px;margin-bottom:8px;font-size:0.9rem;">
              <span style="color:var(--c-muted);">Deskripsi Layanan:</span>
              <span style="font-weight:600;color:var(--c-ink);text-align:right;">${escapeHtml(title || "Layanan Momenin")}</span>
            </div>
            ${customerName ? `
            <div style="display:flex;justify-content:space-between;gap:12px;margin-bottom:8px;font-size:0.9rem;">
              <span style="color:var(--c-muted);">Nama Pemesan:</span>
              <span>${escapeHtml(customerName)}</span>
            </div>` : ''}
            <div style="display:flex;justify-content:space-between;align-items:center;padding-top:12px;border-top:1px dashed #E5DFDC;margin-top:8px;">
              <span style="font-weight:600;color:var(--c-ink);">Total Pembayaran:</span>
              <span style="font-family:var(--font-heading);font-size:1.6rem;font-weight:700;color:#2D142C;">${formattedAmount}</span>
            </div>
          </div>

          <!-- Pilihan Metode Pembayaran -->
          <div style="margin-bottom:20px;">
            <label class="form-label" style="margin-bottom:10px;">Pilih Metode Pembayaran</label>
            <div style="display:grid;gap:10px;" id="pay-methods-list">
              <label class="pay-method-option is-selected">
                <input type="radio" name="pay-method" value="bca" checked style="accent-color:#2D142C;">
                <div style="flex:1;">
                  <strong style="display:block;font-size:0.92rem;color:var(--c-ink);">BCA Virtual Account</strong>
                  <span style="font-size:0.8rem;color:var(--c-muted);">No. VA: <strong>8277 0812 3456 7890</strong> (Otomatis)</span>
                </div>
                <span class="badge badge-outline" style="font-size:0.7rem;">Instan</span>
              </label>

              <label class="pay-method-option">
                <input type="radio" name="pay-method" value="mandiri" style="accent-color:#2D142C;">
                <div style="flex:1;">
                  <strong style="display:block;font-size:0.92rem;color:var(--c-ink);">Mandiri Virtual Account</strong>
                  <span style="font-size:0.8rem;color:var(--c-muted);">No. VA: <strong>8890 0812 3456 7890</strong></span>
                </div>
                <span class="badge badge-outline" style="font-size:0.7rem;">Instan</span>
              </label>

              <label class="pay-method-option">
                <input type="radio" name="pay-method" value="qris" style="accent-color:#2D142C;">
                <div style="flex:1;">
                  <strong style="display:block;font-size:0.92rem;color:var(--c-ink);">QRIS (GoPay, OVO, ShopeePay, Dana, BCA Mobile)</strong>
                  <span style="font-size:0.8rem;color:var(--c-muted);">Scan QR Code langsung dari smartphone Anda</span>
                </div>
                <span class="badge badge-outline" style="font-size:0.7rem;">QRIS</span>
              </label>

              <label class="pay-method-option">
                <input type="radio" name="pay-method" value="cc" style="accent-color:#2D142C;">
                <div style="flex:1;">
                  <strong style="display:block;font-size:0.92rem;color:var(--c-ink);">Kartu Kredit / Debit Visa &amp; Mastercard</strong>
                  <span style="font-size:0.8rem;color:var(--c-muted);">Enkripsi keamanan 256-bit SSL</span>
                </div>
              </label>
            </div>
          </div>

          <div style="background:rgba(40,122,85,0.08);border:1px solid rgba(40,122,85,0.22);border-radius:8px;padding:12px;font-size:0.85rem;color:var(--c-success);display:flex;align-items:center;gap:8px;">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
            <span>Koneksi transaksi aman &amp; terverifikasi otomatis.</span>
          </div>
        </div>

        <div class="dialog-footer" style="padding:16px 24px;">
          <button type="button" class="btn btn-secondary btn-sm" data-action="cancel">Batalkan</button>
          <button type="button" class="btn btn-primary" id="btn-confirm-pay" style="padding:10px 24px;">
            <span>Bayar Sekarang (${formattedAmount})</span>
          </button>
        </div>
      </div>
    `;

    document.body.appendChild(overlay);

    let activeTimers = [];
    const clearTimers = () => {
      activeTimers.forEach(id => clearTimeout(id));
      activeTimers = [];
    };

    const close = () => {
      clearTimers();
      overlay.remove();
    };
    overlay.querySelectorAll('[data-action="cancel"]').forEach(btn => btn.addEventListener("click", close));
    overlay.addEventListener("click", (e) => { if (e.target === overlay) close(); });

    // Highlight selected payment option card
    const methodLabels = overlay.querySelectorAll(".pay-method-option");
    methodLabels.forEach(lbl => {
      lbl.addEventListener("click", () => {
        methodLabels.forEach(item => item.classList.remove("is-selected"));
        lbl.classList.add("is-selected");
      });
    });

    function showSuccessState(methodKey) {
      const modalBody = overlay.querySelector("#checkout-modal-body");
      const footer = overlay.querySelector(".dialog-footer");
      if (footer) footer.style.display = "none";
      const methodLabel = METHOD_LABELS[methodKey] || "Transfer Virtual Account";

      let finished = false;
      const finalizePayment = () => {
        if (finished) return;
        finished = true;
        close();
        if (doneCallback) {
          doneCallback({ orderId: codeId, amountIdr, status: "lunas", method: methodLabel });
        }
        const path = window.location.pathname;
        if (!path.includes("pemesanan.html") && !path.includes("transaksi.html")) {
          window.location.href = path.includes("/app/") ? "transaksi.html" : "app/transaksi.html";
        }
      };

      modalBody.innerHTML = `
        <div style="text-align:center;padding:28px 16px;">
          <div style="width:64px;height:64px;border-radius:50%;background:rgba(40,122,85,0.12);color:var(--c-success);display:flex;align-items:center;justify-content:center;margin:0 auto 18px;">
            <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>
          </div>
          <h3 style="font-size:1.55rem;color:var(--c-ink);margin-bottom:8px;">Pembayaran Berhasil!</h3>
          <p style="color:var(--c-muted);font-size:0.94rem;max-width:400px;margin:0 auto 18px;">
            Terima kasih! Pembayaran DP/Lunas Anda telah terkonfirmasi.
          </p>
          <div style="background:#FFFFFF;border:1px solid #E5DFDC;border-radius:8px;padding:12px 16px;text-align:left;font-size:0.86rem;max-width:360px;margin:0 auto 20px;">
            <div style="display:flex;justify-content:space-between;margin-bottom:6px;"><span style="color:var(--c-muted);">No. Invoice</span><strong>${escapeHtml(codeId)}</strong></div>
            <div style="display:flex;justify-content:space-between;margin-bottom:6px;"><span style="color:var(--c-muted);">Metode</span><span>${escapeHtml(methodLabel)}</span></div>
            <div style="display:flex;justify-content:space-between;"><span style="color:var(--c-muted);">Nominal</span><strong style="color:#2D142C;">${formattedAmount}</strong></div>
          </div>
          <button type="button" class="btn btn-primary" id="btn-checkout-finish" style="width:100%;">
            Lihat Riwayat Pemesanan &rarr;
          </button>
        </div>
      `;

      overlay.querySelector("#btn-checkout-finish").addEventListener("click", finalizePayment);
      activeTimers.push(setTimeout(finalizePayment, 2000));
    }

    const payBtn = overlay.querySelector("#btn-confirm-pay");
    payBtn.addEventListener("click", () => {
      payBtn.disabled = true;
      const selectedRadio = overlay.querySelector('input[name="pay-method"]:checked');
      const methodKey = selectedRadio ? selectedRadio.value : "bca";
      const modalBody = overlay.querySelector("#checkout-modal-body");
      const footer = overlay.querySelector(".dialog-footer");

      if (methodKey === "qris") {
        if (footer) footer.style.display = "none";
        modalBody.innerHTML = `
          <div style="text-align:center;padding:12px 8px;">
            <div class="qris-card-frame">
              <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;padding-bottom:8px;border-bottom:1px solid #E5DFDC;">
                <span style="font-weight:700;font-size:0.85rem;letter-spacing:0.08em;color:#2D142C;">QRIS</span>
                <span style="font-size:0.78rem;font-weight:600;color:var(--c-muted);">Momenin Studio</span>
              </div>
              <svg viewBox="0 0 120 120" width="180" height="180" style="display:block;margin:0 auto;" aria-label="QR Code Pembayaran Momenin Studio">
                <rect width="120" height="120" fill="#FFFFFF"/>
                <rect x="8" y="8" width="28" height="28" fill="none" stroke="#2D142C" stroke-width="4"/>
                <rect x="16" y="16" width="12" height="12" fill="#2D142C"/>
                <rect x="84" y="8" width="28" height="28" fill="none" stroke="#2D142C" stroke-width="4"/>
                <rect x="92" y="16" width="12" height="12" fill="#2D142C"/>
                <rect x="8" y="84" width="28" height="28" fill="none" stroke="#2D142C" stroke-width="4"/>
                <rect x="16" y="92" width="12" height="12" fill="#2D142C"/>
                <path d="M44 10h8v8h-8zm16 0h8v8h-8zm12 8h6v12h-6zm-28 8h12v6H44zm20 12h12v8H64zM10 44h12v8H10zm18 0h8v14h-8zm16 0h14v8H44zm22 6h8v12h-8zm18-6h12v8H84zm18 0h10v14h-10zM10 62h8v14h-8zm18 4h14v8H28zm22-4h10v10H50zm18 6h12v8H68zm20-4h8v16h-8zm14 4h10v8h-10zM44 82h8v12h-8zm14 4h12v8H58zm18-4h8v12h-8zm16 6h14v8H92zm-48 16h12v8H44zm20 0h10v8H64zm16-6h8v14h-8zm14 6h18v8H94z" fill="#2D142C"/>
              </svg>
              <div style="margin-top:12px;padding-top:10px;border-top:1px dashed #E5DFDC;">
                <div style="font-size:0.78rem;color:var(--c-muted);">Total Tagihan</div>
                <div style="font-family:var(--font-heading);font-size:1.5rem;font-weight:700;color:#2D142C;">${formattedAmount}</div>
              </div>
            </div>
            <div class="qris-pulse-status">
              <span class="qris-pulse-dot" aria-hidden="true"></span>
              <span>Menunggu pembayaran... Silakan scan QR Code di atas</span>
            </div>
            <p style="font-size:0.8rem;color:var(--c-muted);margin-top:8px;">Mendukung GoPay, OVO, Dana, ShopeePay, dan seluruh aplikasi m-Banking.</p>
          </div>
        `;

        activeTimers.push(setTimeout(() => showSuccessState("qris"), 4500));
        return;
      }

      if (footer) footer.style.display = "none";
      modalBody.innerHTML = `
        <div style="text-align:center;padding:48px 24px;">
          <div style="width:52px;height:52px;border:4px solid var(--c-line);border-top-color:#2D142C;border-radius:50%;animation:spin 1s linear infinite;margin:0 auto 20px;"></div>
          <h3 style="font-size:1.3rem;margin-bottom:8px;">Memverifikasi Pembayaran...</h3>
          <p style="color:var(--c-muted);font-size:0.95rem;">Mohon jangan menutup jendela ini selagi sistem memproses transaksi Anda.</p>
        </div>
        <style>@keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }</style>
      `;

      activeTimers.push(setTimeout(() => showSuccessState(methodKey), 1500));
    });
  }

  // Download simulation triggering an actual file download in browser
  function downloadMockFile(fileName, contentText = "Dokumentasi Momenin") {
    const blob = new Blob([contentText], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = fileName || "momenin-dokumentasi.jpg";
    document.body.appendChild(a);
    a.click();
    setTimeout(() => {
      a.remove();
      URL.revokeObjectURL(url);
    }, 200);
    showToast(`Mengunduh ${fileName}...`, "success");
  }

  window.ui = {
    escapeHtml,
    showToast,
    openDialog,
    openCheckoutModal,
    downloadMockFile,
    formatRupiah,
    formatDate,
    formatBytes
  };
  window.escapeHtml = escapeHtml;
  window.toast = showToast;
  window.formatRupiah = formatRupiah;
  window.formatDate = formatDate;
  window.formatBytes = formatBytes;
})();
