{
  const $ = (i) => document.getElementById(i),
    A = "#E95903";
  // Dessins provisoires (viewBox 240x160) ; c = couleur de marque, A = orange
  const c = "currentColor",
    s = (d, w = 8, k = c) =>
      `<path d="${d}" fill="none" stroke="${k}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`,
    f = (d, k = c, o = 1) => `<path d="${d}" fill="${k}" opacity="${o}"/>`,
    o = (x, y, r, w = 8, k = c) =>
      `<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${k}" stroke-width="${w}"/>`;
  const tube = (k, op) =>
    `<g fill="none" stroke-linecap="butt"><path d="M-10 122C70 122 90 52 186 58" stroke="${k}" stroke-width="46" opacity="${op}"/></g><ellipse cx="187" cy="58" rx="11" ry="23" fill="${c}"/><ellipse cx="188" cy="58" rx="6" ry="14" fill="${A}"/>`;
  const D = {
    gauge: () =>
      o(120, 66, 46, 9) +
      `<path d="M93.1 92.9A38 38 0 1 1 146.9 92.9" pathLength="100" fill="none" stroke="${c}" stroke-width="8" stroke-dasharray="2 10.25" stroke-dashoffset="1"/>` +
      s("M120 66L139 44", 6, A) +
      `<circle cx="120" cy="66" r="6" fill="${c}"/>` +
      f("M108 114h24v10h-24zM102 126h36v14h-36zM109 142h22v12h-22z"),
    switch: () =>
      f("M78 28h84v74H78z") +
      `<rect x="90" y="40" width="26" height="50" fill="${A}"/>` +
      s("M130 48h20M130 64h20M130 80h20", 4, "var(--tint)") +
      f("M108 104h24v12h-24zM102 118h36v14h-36zM112 134h16v14h-16z"),
    clear: () => tube(c, 0.3),
    tube: () => tube(c, 1),
    hot: () => tube(A, 0.75),
    arm: () =>
      tube(c, 0.35) +
      `<path d="M-10 122C70 122 90 52 180 58" fill="none" stroke="${A}" stroke-width="46" stroke-dasharray="4 11"/>`,
    coil: () =>
      [52, 41, 30].map((r, i) => o(112, 80, r, 8, i == 1 ? A : c)).join("") +
      s("M112 132H206", 8) +
      f("M204 125h16v14h-16z", A),
    fit: () =>
      f("M36 60h40v40H36zM80 48h36v64H80z") +
      f("M120 58h46v44h-46z", A) +
      f("M170 66h34v28h-34z") +
      s("M92 50v60M104 50v60", 3, "var(--tint)") +
      s("M44 62v36M52 62v36M60 62v36M68 62v36", 3, "var(--tint)"),
    elbow: () =>
      f("M60 100h34V84a30 30 0 0 1 30-30h20v36h-14v46H60z") +
      f("M148 48h34v48h-34z", A) +
      f("M54 128h82v16H54z"),
    valve: () =>
      f("M94 18h52v56H94z") +
      f("M104 30h32v32h-32z", A) +
      f("M110 76h20v12h-20zM66 90h108v38H66zM44 82h20v54H44zM176 82h20v54h-20z") +
      s("M146 34h26v-14", 5),
    check: () =>
      f("M52 60h40v40H52zM148 60h40v40h-40z") +
      f("M96 48h48v64H96z", A) +
      s("M108 80h22M122 70l10 10l-10 10", 5, "#fff") +
      f("M110 30h20v16h-20z"),
    cock: () =>
      f("M60 78h120v40H60zM38 70h20v56H38zM182 70h20v56h-20zM112 54h16v22h-16z") + s("M120 46H186", 14, A),
    flow: () =>
      f("M56 74h34v44H56zM150 74h34v44h-34z") +
      f("M90 62h60v68H90z", A) +
      f("M106 44h28v18h-28zM112 18h16v26h-16z") +
      s("M104 96h32M126 86l10 10l-10 10", 5, "#fff") +
      s("M112 26h16M112 34h16", 3, "var(--tint)"),
    duct: () =>
      `<path d="M20 118C90 118 90 48 206 56" fill="none" stroke="${c}" stroke-width="62" opacity=".28"/><path d="M20 118C90 118 90 48 206 56" fill="none" stroke="${c}" stroke-width="66" stroke-dasharray="5 9"/><ellipse cx="208" cy="56" rx="14" ry="33" fill="${A}"/>`,
    can: () =>
      f("M88 56h52v88H88z") +
      f("M88 78h52v36H88z", A) +
      f("M94 44h40v12H94zM106 28h20v16h-20z") +
      s("M126 34H206", 4) +
      s("M214 24l8-6M218 34h10M214 44l8 6", 4, A),
    mute: () =>
      f("M56 66h30v30H56zM90 54h18v54H90z") +
      `<rect x="112" y="60" width="82" height="42" rx="18" fill="${A}"/>` +
      s("M126 70v22M138 70v22M150 70v22M162 70v22M174 70v22", 3, "#fff"),
  };

  const FR = TEXT_FR,
    EN = {};
  // Lecture du catalogue (js/products.js)
  const tr = (v, l) => (v && typeof v === "object" ? v[l] : v);
  const F = FAMILIES.map((f) => f.fr),
    FE = FAMILIES.map((f) => f.en);
  const P = PRODUCTS.map((p) => [
    p.name.fr,
    FAMILIES.findIndex((f) => f.id === p.family),
    p.drawing,
    p.detail.fr,
  ]);
  const PE = PRODUCTS.map((p) => [p.name.en, p.detail.en]);
  document.querySelectorAll("[data-t]").forEach((e) => (EN[e.dataset.t] = e.textContent));
  let L = "en";
  try {
    if (localStorage.getItem("epm-lang") === "fr") L = "fr";
  } catch {}
  const en = () => L === "en",
    nm = (i) => (en() ? PE[i][0] : P[i][0]),
    dt = (i) => (en() && PE[i][1]) || P[i][3],
    t = (k) => (en() ? EN : FR)[k];
  const K = "epm-devis",
    nz = (t) =>
      t
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase();
  const OLD = {
    "Soufflette haute pression": "Aérosol dépoussiérant haute pression",
    "Vanne papillon": "Régleur de débit unidirectionnel ASC",
  };
  let fam = 0,
    all = false,
    cart = {};
  try {
    const v = JSON.parse(localStorage.getItem(K) || "{}");
    for (const k in v) if ((k in OLD || P.some((p) => p[0] === k)) && v[k] > 0) cart[OLD[k] || k] = v[k] | 0;
  } catch {}

  const slug = (i) =>
      "p-" +
      nz(PE[i][0])
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, ""),
    pick = (v) => tr(v, L),
    ico = '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><use href="#ic"/></svg>';
  const art = (i) =>
    PRODUCTS[i].photo
      ? `<img src="${PRODUCTS[i].photo}" alt="${nm(i)}">`
      : `<svg viewBox="0 0 240 160" aria-hidden="true">${D[P[i][2]]()}</svg>`;
  const add = (i, c = "") => {
    const y = cart[P[i][0]];
    return `<button type="button" data-i="${i}" class="${c}${y ? " in" : ""}" aria-label="${y ? (en() ? "In quote, remove" : "Dans le devis, retirer") : en() ? "Add to quote" : "Ajouter au devis"}: ${nm(i)}">${y ? (en() ? "✓ In your quote" : "✓ Dans le devis") : ico + (en() ? "Add to quote" : "Ajouter au devis")}</button>`;
  };
  const card = (i) =>
    `<li><a class="pic" href="#${slug(i)}" tabindex="-1" aria-hidden="true">${art(i)}</a><h3><a href="#${slug(i)}">${nm(i)}</a></h3><small>${dt(i)}</small>${add(i)}</li>`;
  // page produit
  let cur = -1,
    back = 0;
  const page = () => {
    if (cur < 0) return;
    const i = cur,
      x = PRODUCTS[i],
      k = [...new Set([...Object.keys(x.specs), ...x.missing])];
    const rel = P.map((p, j) => j)
      .filter((j) => j !== i && P[j][1] === P[i][1])
      .slice(0, 4);
    $("prod").innerHTML =
      `<a href="#catalogue">← ${en() ? "Back to the catalogue" : "Retour au catalogue"}</a><div class="pd"><div class="big"><button type="button" class="pic" id="zo" aria-label="${en() ? "Enlarge the picture" : "Agrandir l’image"}">${art(i)}</button><small>${en() ? "Click the picture to enlarge it." : "Cliquez sur l’image pour l’agrandir."}${PRODUCTS[i].photo ? "" : en() ? " Placeholder drawing until the photo is ready." : " Illustration provisoire en attendant la photo."}</small></div>
<div><p class="fa">${(en() ? FE : F)[P[i][1]]}</p><h1 tabindex="-1">${nm(i)}</h1><p class="de">${pick(x.description)}</p><div class="act">${add(i, "b o")}<a href="#contact">${en() ? "View my quote" : "Voir mon devis"}</a></div>
<h2>${en() ? "Data sheet" : "Fiche technique"}</h2><table><tbody>${k.map((k) => `<tr><th scope="row">${pick(SPEC_LABELS[k])}</th>${x.specs[k] ? `<td>${pick(x.specs[k])}</td>` : `<td class="no">${en() ? "To be confirmed by EPM" : "À confirmer par EPM"}</td>`}</tr>`).join("")}</tbody></table>
<p class="nt">${en() ? "Data taken from EPM’s Ouedkniss listings, to be checked against the manufacturer’s documents." : "Données reprises des annonces Ouedkniss d’EPM, à vérifier avec les documents du fabricant."}</p></div></div>
${rel.length ? `<div class="rel"><h2>${en() ? "In the same family" : "Dans la même famille"}</h2><ul class="grid">${rel.map(card).join("")}</ul></div>` : ""}`;
  };
  const route = (first) => {
    const h = location.hash.slice(1),
      i = P.findIndex((p, i) => slug(i) === h),
      was = cur;
    if (i >= 0) {
      if (was < 0) back = scrollY;
      cur = i;
      $("home").hidden = true;
      $("prod").hidden = false;
      page();
      scrollTo({ top: 0, behavior: "instant" });
      if (!first) $("prod").querySelector("h1").focus({ preventScroll: true });
    } else if (was >= 0) {
      cur = -1;
      $("prod").hidden = true;
      $("prod").innerHTML = "";
      $("home").hidden = false;
      if ((h && h !== "catalogue") || !back)
        document.getElementById(h || "haut")?.scrollIntoView({ behavior: "instant" });
      else scrollTo({ top: back, behavior: "instant" });
    }
  };
  addEventListener("hashchange", () => route());
  $("zoom").onclick = (e) => {
    if (e.target === $("zoom") || e.target.id === "zc") $("zoom").close();
  };
  const draw = () => {
    page();
    $("tabs").innerHTML = (en() ? FE : F)
      .map((x, i) => `<button type="button" data-f="${i}">${x}</button>`)
      .join("");
    const q = nz($("q").value.trim())
        .split(/\s+/)
        .map((x) => (x.length > 4 ? x.replace(/s$/, "") : x)),
      r = P.map((p, i) => [p, i]).filter(
        ([p, i]) =>
          (!fam || p[1] === fam) &&
          q.every((w) => nz([p[0], F[p[1]], p[3], PE[i][0], FE[p[1]], PE[i][1]].join(" ")).includes(w)),
      ),
      v = all ? r : r.slice(0, 12);
    [...$("tabs").children].forEach((b, i) => b.setAttribute("aria-pressed", i === fam));
    const z = $("q").value.trim(),
      n = r.length;
    $("res").textContent = en()
      ? n
        ? `${n} product${n > 1 ? "s" : ""}${z ? ` for “${z}”` : ", price and availability on request"}`
        : "No product found. Describe the part in your quote request: the online catalogue is not exhaustive."
      : n
        ? `${n} produit${n > 1 ? "s" : ""}${z ? ` pour « ${z} »` : ", prix et disponibilité sur devis"}`
        : "Aucun produit trouvé. Décrivez la pièce dans la demande de devis : le catalogue en ligne n’est pas exhaustif.";
    $("list").innerHTML = v.map(([p, i]) => card(i)).join("");
    $("more").hidden = v.length === r.length;
    $("more").style.display = v.length === r.length ? "none" : "";
    $("more").textContent = en() ? `Show all ${r.length} products` : `Afficher les ${r.length} produits`;
  };
  const bag = () => {
    const k = Object.keys(cart);
    $("count").textContent = k.length;
    $("cart").innerHTML =
      k
        .map((n) => {
          const i = P.findIndex((p) => p[0] === n);
          return `<li><span>${nm(i)}</span><button type="button" data-i="${i}" data-d="-1" aria-label="${en() ? "Less" : "Moins"}: ${nm(i)}">−</button><b>${cart[n]}</b><button type="button" data-i="${i}" data-d="1" aria-label="${en() ? "More" : "Plus"}: ${nm(i)}">+</button></li>`;
        })
        .join("") ||
      `<li class="e">${en() ? "Your list is empty for now." : "Votre liste est vide pour le moment."}</li>`;
    $("out").hidden = true;
    try {
      localStorage.setItem(K, JSON.stringify(cart));
    } catch {}
  };
  $("tabs").onclick = (e) => {
    const b = e.target.closest("button");
    if (b) {
      fam = +b.dataset.f;
      all = false;
      draw();
    }
  };
  $("more").onclick = () => {
    all = true;
    draw();
  };
  $("q").addEventListener("input", () => {
    fam = 0;
    all = false;
    draw();
  });
  $("find").onsubmit = (e) => {
    e.preventDefault();
    $("catalogue").scrollIntoView();
  };
  $("sug").onclick = (e) => {
    if (e.target.tagName === "BUTTON") {
      $("q").value = e.target.textContent;
      fam = 0;
      all = false;
      draw();
      $("catalogue").scrollIntoView();
    }
  };
  const tap = (e) => {
    const z = e.target.closest("#zo");
    if (z) {
      $("zp").innerHTML = art(cur);
      $("zn").textContent = nm(cur);
      $("zoom").showModal();
      return;
    }
    const b = e.target.closest("button[data-i]");
    if (!b) return;
    const n = P[b.dataset.i][0],
      box = e.currentTarget;
    if (cart[n]) delete cart[n];
    else cart[n] = 1;
    draw();
    bag();
    box.querySelector(`button[data-i="${b.dataset.i}"]`)?.focus({ preventScroll: true });
  };
  $("list").onclick = tap;
  $("prod").onclick = tap;
  $("cart").onclick = (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    const n = P[b.dataset.i][0];
    cart[n] += +b.dataset.d;
    if (cart[n] < 1) delete cart[n];
    draw();
    bag();
    document.querySelector(`#cart [data-i="${b.dataset.i}"][data-d="${b.dataset.d}"]`)?.focus();
  };
  $("fm").addEventListener("input", () => ($("out").hidden = true));
  $("fm").onsubmit = (e) => {
    e.preventDefault();
    const l = Object.entries(cart)
        .map(([n, q]) => `- ${nm(P.findIndex((p) => p[0] === n))}: ${q}`)
        .join("\n"),
      m = $("msg").value.trim(),
      x = en()
        ? `Hello,\n\nI would like a quote${l ? " for:\n" + l : "."}${m ? "\n\nDetails: " + m : ""}\n\n`
        : `Bonjour,\n\nJe souhaite un devis${l ? " pour :\n" + l : "."}${m ? "\n\nPrécisions : " + m : ""}\n\n`,
      y = x + `${$("who").value.trim()}\n${$("tel").value.trim()}`;
    $("txt").textContent = y;
    $("mail").href =
      "mailto:epmindustry01@gmail.com?subject=" +
      encodeURIComponent(en() ? "Quote request" : "Demande de devis") +
      "&body=" +
      encodeURIComponent(y);
    $("out").hidden = false;
    $("copy").textContent = t("copy");
  };
  const cp = (b, x) =>
    ($(b).onclick = async () => {
      try {
        await navigator.clipboard.writeText($(x).textContent);
        $(b).textContent = en() ? "Text copied" : "Texte copié";
      } catch {
        getSelection().selectAllChildren($(x));
        $(b).textContent = en() ? "Text selected" : "Texte sélectionné";
      }
    });
  cp("copy", "txt");
  cp("scopy", "stxt");
  $("sf").addEventListener("input", () => ($("sout").hidden = true));
  $("sf").onsubmit = (e) => {
    e.preventDefault();
    const g = (i) => $(i).value.trim(),
      l = [...$("ck").querySelectorAll("label")]
        .filter((x) => x.querySelector("input").checked)
        .map((x) => "- " + x.textContent)
        .join("\n"),
      y =
        (en()
          ? `Hello,\n\nWe would like to become a supplier of EPM Industry.\n\nCompany: ${g("sco")}\nCountry: ${g("sct")}\nE-mail: ${g("sem")}`
          : `Bonjour,\n\nNous souhaitons devenir fournisseur d’EPM Industry.\n\nEntreprise : ${g("sco")}\nPays : ${g("sct")}\nE-mail : ${g("sem")}`) +
        (g("swe") ? `\nWeChat / WhatsApp: ${g("swe")}` : "") +
        (l ? `\n\n${t("q5")}:\n${l}` : "") +
        (g("sms") ? `\n\n${g("sms")}` : "");
    $("stxt").textContent = y;
    $("smail").href =
      "mailto:epmindustry01@gmail.com?subject=" +
      encodeURIComponent((en() ? "Supplier application: " : "Candidature fournisseur : ") + g("sco")) +
      "&body=" +
      encodeURIComponent(y);
    $("sout").hidden = false;
    $("scopy").textContent = t("copy");
  };
  const lang = () => {
    document.documentElement.lang = L;
    document.querySelectorAll("[data-t]").forEach((e) => (e.textContent = t(e.dataset.t)));
    $("q").placeholder = en() ? "Gauge, PTFE, WIKA…" : "Manomètre, PTFE, WIKA…";
    $("q").setAttribute("aria-label", en() ? "Search products" : "Rechercher un produit");
    [...$("lg").children].forEach((b) => b.setAttribute("aria-pressed", b.dataset.l === L));
    $("sout").hidden = true;
    draw();
    bag();
  };
  $("lg").onclick = (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    L = b.dataset.l;
    try {
      localStorage.setItem("epm-lang", L);
    } catch {}
    lang();
  };
  // inclinaison 3D des cartes sous la souris
  if (matchMedia("(hover:hover) and (prefers-reduced-motion:no-preference)").matches) {
    const set = (p, x, y) => {
      p.style.setProperty("--ry", x + "deg");
      p.style.setProperty("--rx", y + "deg");
    };
    document.addEventListener("pointermove", (e) => {
      const p = e.target.closest?.("a.pic,button.pic");
      if (!p) return;
      const b = p.getBoundingClientRect();
      set(p, ((e.clientX - b.left) / b.width - 0.5) * 26, (0.5 - (e.clientY - b.top) / b.height) * 22);
    });
    document.addEventListener("pointerout", (e) => {
      const p = e.target.closest?.("a.pic,button.pic");
      if (p && !p.contains(e.relatedTarget)) set(p, 0, 0);
    });
  }
  lang();
  route(true);
}
