(() => {
  if (document.getElementById('amanpulo-whatsapp-contact')) return;
  const style = document.createElement('style');
  style.textContent = '#amanpulo-whatsapp-contact{position:fixed;right:22px;bottom:22px;z-index:9998;display:inline-flex;align-items:center;gap:9px;padding:12px 17px;border-radius:999px;background:#234c3b;color:#fff;text-decoration:none;font:600 13px/1.2 Arial,sans-serif;box-shadow:0 5px 18px #0003;transition:transform .18s,background .18s}#amanpulo-whatsapp-contact:hover{transform:translateY(-2px);background:#183b2e}#amanpulo-whatsapp-contact:focus-visible{outline:3px solid #d0ad72;outline-offset:3px}@media(max-width:600px){#amanpulo-whatsapp-contact{right:14px;bottom:14px;padding:11px 14px;font-size:12px}}';
  document.head.appendChild(style);
  const link = document.createElement('a');
  link.id = 'amanpulo-whatsapp-contact';
  link.href = 'https://wa.me/639621092624';
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  link.setAttribute('aria-label', 'Contact Cala Laiya on WhatsApp at +63 962 109 2624');
  link.innerHTML = '<span aria-hidden="true">WhatsApp</span><span>+63 962 109 2624</span>';
  document.body.appendChild(link);
})();
