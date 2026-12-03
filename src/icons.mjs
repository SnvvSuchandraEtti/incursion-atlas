const paths={
 map:'<circle cx="5" cy="6" r="2.5"/><circle cx="18" cy="4" r="2"/><circle cx="17" cy="18" r="3"/><path d="m7.5 5.7 8.5-1.4M6.5 8l8.4 8M18 6l-.7 9"/>',
 book:'<path d="M3 4.5c3.7-.7 6.8-.1 9 1.6 2.2-1.7 5.3-2.3 9-1.6v14c-3.7-.7-6.8-.1-9 1.6-2.2-1.7-5.3-2.3-9-1.6zM12 6v14"/>',
 target:'<circle cx="12" cy="12" r="7.5"/><circle cx="12" cy="12" r="3"/><path d="M12 1v5m0 12v5M1 12h5m12 0h5"/>',
 clock:'<circle cx="12" cy="12" r="9"/><path d="M12 6v6l4 2"/>',
 list:'<path d="M7 6h14M7 12h14M7 18h14M3 6h.1M3 12h.1M3 18h.1"/>',
 share:'<path d="m8 11 8-5m-8 7 8 5"/><circle cx="5" cy="12" r="3"/><circle cx="18" cy="4" r="3"/><circle cx="18" cy="20" r="3"/>',
 menu:'<path d="M3 6h18M3 12h18M3 18h18"/>',
 flag:'<path d="M5 21V3c5-3 8 3 14 0v10c-6 3-9-3-14 0"/>',
 play:'<path d="m8 5 11 7-11 7z"/>',
 layer:'<path d="m12 3 10 5-10 5L2 8zm-9 10 9 4 9-4m-18 5 9 4 9-4"/>',
 compass:'<circle cx="12" cy="12" r="9"/><path d="m16 8-2.6 5.4L8 16l2.6-5.4z"/>',
 calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4m10-4v4M3 10h18"/>',
 chevron:'<path d="m9 5 7 7-7 7"/>'
};
export const icon=(name)=>'<svg class="ico" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round">'+(paths[name]||'')+'</svg>';
