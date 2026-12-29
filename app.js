/**
 * PostaMatrix — Responsive Outlook-Safe HTML Email Builder & Client Quirks Simulator
 * Created by Lucas Brito Maia & Lukie Labs (https://lukie.com.br)
 */
(function (root) {
  "use strict";

  function esc(s) {
    return String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }

  function compileEmailHtml(blocks) {
    const rows = blocks
      .map((b) => {
        if (b.type === "hero") {
          return `<tr><td style="padding:28px 32px 16px 32px;font-family:-apple-system,Segoe UI,Roboto,Arial,sans-serif;">
  <div style="font-size:11px;font-weight:700;letter-spacing:1.4px;text-transform:uppercase;color:#0284c7;margin-bottom:8px;">LUKIE LABS PLATFORM</div>
  <h1 style="margin:0 0 12px 0;font-size:24px;line-height:1.25;color:#0f172a;">${esc(b.heading)}</h1>
  <p style="margin:0;font-size:15px;line-height:1.6;color:#334155;">${esc(b.body)}</p>
</td></tr>`;
        }
        if (b.type === "otp") {
          return `<tr><td style="padding:12px 32px;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:#f1f5f9;border:1px solid #cbd5e1;border-radius:8px;">
    <tr><td align="center" style="padding:18px;font-family:Consolas,Monaco,monospace;font-size:26px;font-weight:700;letter-spacing:4px;color:#0f172a;">${esc(b.code)}</td></tr>
  </table>
</td></tr>`;
        }
        if (b.type === "receipt") {
          return `<tr><td style="padding:14px 32px;font-family:-apple-system,Segoe UI,Arial,sans-serif;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;font-size:14px;color:#1e293b;">
    <tr><td style="padding:8px 0;border-bottom:1px solid #e2e8f0;font-weight:600;">Item Description</td><td align="right" style="padding:8px 0;border-bottom:1px solid #e2e8f0;font-weight:600;">Amount</td></tr>
    <tr><td style="padding:10px 0;border-bottom:1px solid #f1f5f9;">${esc(b.item)}</td><td align="right" style="padding:10px 0;border-bottom:1px solid #f1f5f9;font-family:monospace;">${esc(b.amount)}</td></tr>
  </table>
</td></tr>`;
        }
        if (b.type === "cta") {
          return `<tr><td align="left" style="padding:18px 32px 24px 32px;">
  <table role="presentation" cellpadding="0" cellspacing="0" border="0">
    <tr><td align="center" bgcolor="#0284c7" style="border-radius:6px;">
      <a href="${esc(b.url)}" target="_blank" style="display:inline-block;padding:13px 24px;font-family:-apple-system,Segoe UI,Arial,sans-serif;font-size:15px;font-weight:600;color:#ffffff;text-decoration:none;">${esc(b.label)}</a>
    </td></tr>
  </table>
</td></tr>`;
        }
        return `<tr><td style="padding:20px 32px 28px 32px;border-top:1px solid #e2e8f0;font-family:-apple-system,Segoe UI,Arial,sans-serif;font-size:12px;line-height:1.5;color:#64748b;">
  ${esc(b.note)}<br/>
  <a href="{{unsubscribe_url}}" style="color:#0284c7;text-decoration:underline;">Manage notification preferences</a>
</td></tr>`;
      })
      .join("\n");

    return `<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "http://www.w3.org/TR/xhtml1/DTD/xhtml1-transitional.dtd">
<html xmlns="http://www.w3.org/1999/xhtml" lang="en">
<head>
  <meta http-equiv="Content-Type" content="text/html; charset=UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta name="color-scheme" content="light dark" />
  <title>Transactional Email — Compiled by PostaMatrix (Lucas Brito Maia &amp; Lukie Labs)</title>
</head>
<body style="margin:0;padding:0;background-color:#e2e8f0;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:#e2e8f0;padding:28px 12px;">
    <tr>
      <td align="center">
        <table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0" style="max-width:600px;width:100%;background-color:#ffffff;border-radius:10px;overflow:hidden;">
${rows}
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
  }

  function auditEmailQuirks(html) {
    const bytes = new TextEncoder().encode(html).length;
    const usesFlexOrGrid = /display\s*:\s*(?:flex|grid)/i.test(html);
    return {
      bytes,
      kb: Number((bytes / 1024).toFixed(2)),
      gmailClipped: bytes > 102400,
      outlookSafe: !usesFlexOrGrid,
    };
  }

  const PostaMatrixCore = { compileEmailHtml, auditEmailQuirks };
  if (typeof module !== "undefined" && module.exports) module.exports = PostaMatrixCore;
  root.PostaMatrixCore = PostaMatrixCore;

  if (typeof document === "undefined") return;

  let blocks = [
    { type: "hero", heading: "Hello {{user_name}}, your deployment succeeded", body: "Production release v2027.4 passed all 18 security & contract gates across US-West and South America." },
    { type: "otp", code: "{{otp_verification_code}}" },
    { type: "receipt", item: "Enterprise Multi-Tenant Cluster (Annual)", amount: "{{invoice_total}}" },
    { type: "cta", label: "Inspect Deployment Telemetry →", url: "https://lukie.com.br" },
    { type: "footer", note: "Sent by Lukie Labs Infrastructure • Curitiba, PR, Brazil — Created by Lucas Brito Maia & Lukie Labs." },
  ];

  const listEl = document.getElementById("pm-block-list");
  const frameEl = document.getElementById("pm-preview-frame");
  const srcEl = document.getElementById("pm-html-source");
  const gaugeEl = document.getElementById("pm-byte-gauge");

  function renderAll() {
    listEl.innerHTML = blocks
      .map((b, i) => {
        const mainField =
          b.type === "hero" ? "heading" : b.type === "otp" ? "code" : b.type === "receipt" ? "item" : b.type === "cta" ? "label" : "note";
        return `
        <div class="pm-block-item">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:0.35rem;">
            <span class="ll-tag ll-tag-cyan">${i + 1}. ${b.type.toUpperCase()}</span>
            <button class="ll-btn ll-btn-danger" data-del="${i}" type="button" style="padding:0.15rem 0.45rem; font-size:0.7rem;">×</button>
          </div>
          <input class="ll-input" data-idx="${i}" data-key="${mainField}" value="${esc(b[mainField])}" aria-label="Edit block ${i + 1}" />
        </div>`;
      })
      .join("");

    const compiled = compileEmailHtml(blocks);
    const audit = auditEmailQuirks(compiled);
    srcEl.value = compiled;
    frameEl.srcdoc = compiled;
    gaugeEl.textContent = `${audit.kb} KB / 102.4 KB (${audit.gmailClipped ? "CLIPPED" : "Safe"})`;
  }

  listEl.addEventListener("input", (e) => {
    const idx = e.target.getAttribute("data-idx");
    const key = e.target.getAttribute("data-key");
    if (idx !== null && key) {
      blocks[Number(idx)][key] = e.target.value;
      const compiled = compileEmailHtml(blocks);
      const audit = auditEmailQuirks(compiled);
      srcEl.value = compiled;
      frameEl.srcdoc = compiled;
      gaugeEl.textContent = `${audit.kb} KB / 102.4 KB`;
    }
  });

  listEl.addEventListener("click", (e) => {
    const del = e.target.getAttribute("data-del");
    if (del !== null) { blocks.splice(Number(del), 1); renderAll(); }
  });

  document.getElementById("pm-add-block").addEventListener("click", () => {
    const t = document.getElementById("pm-new-type").value;
    const defaults = {
      hero: { type: "hero", heading: "New Section Headline", body: "Supporting operational summary for {{user_name}}." },
      otp: { type: "otp", code: "849-201" },
      receipt: { type: "receipt", item: "Dedicated Worker Node", amount: "$0.00 (Free Open-Source)" },
      cta: { type: "cta", label: "Open Dashboard", url: "https://lukie.com.br" },
      footer: { type: "footer", note: "Lukie Labs • Created by Lucas Brito Maia & Lukie Labs" },
    };
    blocks.push(defaults[t]);
    renderAll();
  });

  document.getElementById("pm-view-desktop").addEventListener("click", () => frameEl.classList.remove("mobile-view"));
  document.getElementById("pm-view-mobile").addEventListener("click", () => frameEl.classList.add("mobile-view"));
  document.getElementById("pm-toggle-dark").addEventListener("click", () => frameEl.classList.toggle("forced-dark"));

  document.getElementById("pm-dl-html").addEventListener("click", () => {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([srcEl.value], { type: "text/html;charset=utf-8" }));
    a.download = "postamatrix-email.html";
    a.click();
  });

  document.getElementById("pm-copy-html").addEventListener("click", (e) => {
    navigator.clipboard?.writeText(srcEl.value);
    const b = e.currentTarget;
    b.textContent = "Copied!";
    setTimeout(() => (b.textContent = "Copy HTML"), 1300);
  });

  renderAll();
})(typeof globalThis !== "undefined" ? globalThis : window);
