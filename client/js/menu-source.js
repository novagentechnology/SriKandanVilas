/* Public menu reads only. One request shared by all menu views. */
(function (root) {
  'use strict';
  const fallbackImage = 'images/menu-placeholder.svg';
  const escape = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const bool = value => value === true || /^(true|1)$/i.test(String(value).trim());
  const aliases = {
    'vegetarian-tiffin':'breads-starters', tiffin:'breads-starters', breakfast:'breads-starters', breads:'breads-starters',
    meals:'meals-rice', feasts:'meals-rice', dosas:'non-veg-dosas', 'non-vegetarian-dosa':'non-veg-dosas',
    'curry-portions':'curries', 'fried-rice-basmathi':'fried-rice', 'nasi-goreng-basmathi':'fried-rice',
    noodles:'koththu-noodles', 'koththu-varieties':'koththu-noodles', 'pasta-spaghetti':'koththu-noodles'
  };
  function formatDriveUrl(val) {
    const str = String(val || '').trim();
    const driveMatch = str.match(/\/file\/d\/([a-zA-Z0-9_-]+)/) || str.match(/[?&]id=([a-zA-Z0-9_-]+)/);
    if (driveMatch && driveMatch[1]) {
      return `https://srikandanvilas-sms-api.srikandanvilas1.workers.dev/api/image/${driveMatch[1]}`;
    }
    return str;
  }
  function image(value) {
    const path = formatDriveUrl(value);
    if (!path) return fallbackImage;
    try {
      const url = new URL(path, root.location?.href || 'https://example.com/menu.html');
      if (url.protocol === 'https:' || (url.origin === root.location?.origin && /^(http:|file:)$/.test(url.protocol))) return url.href;
    } catch (_) {}
    return fallbackImage;
  }
  function normalize(rows) {
    if (!Array.isArray(rows)) throw new Error('Expected menu rows');
    const seen = new Set();
    return rows.flatMap(row => {
      if (!row || typeof row !== 'object') return [];
      const name = String(row.name || '').trim();
      const priceText = String(row.price ?? '').trim().replace(/^(LKR|Rs\.?)\s*/i, '').replace(/,/g, '');
      const price = /^\d+(\.\d{1,2})?$/.test(priceText) ? Number(priceText) : NaN;
      if (!name || !Number.isFinite(price) || price < 0) return [];
      const portion = String(row.portion || '').trim();
      const id = String(row.id || [name,portion].join('|')).trim();
      if (seen.has(id)) return [];
      seen.add(id);
      const rawCat = String(row.category || '').trim().toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
      const category = aliases[rawCat] || rawCat || 'other';
      const label = root.MENU_DATA?.MENU_CATEGORIES.find(c => c.id === category)?.label || String(row.category || 'Other');
      const description = String(row.description || '');
      return [{id,name,portion,price,category,tamilName:String(row.tamilName || row.tamil_name || ''),sinhalaName:String(row.sinhala_name || ''),
        isVeg:bool(row.isVeg ?? row.is_veg),isPopular:bool(row.isPopular),isSignature:bool(row.isSignature),
        spiceLevel:Math.min(3,Math.max(0,Number(row.spiceLevel)||0)),image:image(row.image || row.image_url),
        priceFormatted:'LKR '+price.toLocaleString('en-LK',{minimumFractionDigits:2,maximumFractionDigits:2}),
        categoryLabel:{en:label,ta:label,si:label},description:{en:description,ta:String(row.description_ta || description),si:String(row.description_si || description)}}];
    });
  }
  let pending;
  async function fetchSheetDbMenu(configuredUrl, signal) {
    let response = await fetch(configuredUrl,{method:'GET',cache:'no-store',signal});
    if (!response.ok && response.status === 404 && configuredUrl.includes('?sheet=')) {
      const fallbackUrl = configuredUrl.split('?')[0];
      const fallbackRes = await fetch(fallbackUrl,{method:'GET',cache:'no-store',signal});
      if (fallbackRes.ok) response = fallbackRes;
    }
    if (!response.ok) throw new Error('Menu HTTP '+response.status);
    return response.json();
  }
  function load() {
    if (pending) return pending;
    pending = (async () => {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 10000);
      try {
        const cfg = root.MENU_DATA?.RESTAURANT_CONFIG || {};
        const publicUrl = cfg.publicMenuApiUrl || '';
        const sheetDbUrl = cfg.sheetDbApiUrl || '';
        let rows = null;

        if (publicUrl) {
          try {
            const res = await fetch(publicUrl,{method:'GET',cache:'default',signal:controller.signal});
            if (res.ok) rows = await res.json();
          } catch (err) {
            if (controller.signal.aborted || !sheetDbUrl) throw err;
          }
        }

        if (rows === null && sheetDbUrl) {
          rows = await fetchSheetDbMenu(sheetDbUrl, controller.signal);
        }

        if (rows === null) throw new Error('Menu source unavailable');
        const items = normalize(rows);
        if (rows.length && !items.length) return {items:[],source:'invalid'};
        return {items,source:'live'};
      } catch (error) {
        console.warn('Menu fetch failed:', error);
        return {items:[], source:'error'};
      } finally { clearTimeout(timeout); }
    })();
    return pending;
  }
  root.MenuSource = {load,normalize,escape,image,fallbackImage};
})(typeof window !== 'undefined' ? window : globalThis);
