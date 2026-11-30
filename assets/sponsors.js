/*
 * EMPLACEMENTS DE LA TENUE — saison 2027
 *
 * Une ligne = un emplacement physique sur la tenue (12 au total).
 * Les lignes d'une même zone sont regroupées à l'affichage.
 *
 * Pour passer un emplacement de « libre » à « pris » : sur SA ligne,
 * remplacer  sponsor: null  par  sponsor: "Nom du sponsor".
 * Rien d'autre à toucher :
 * l'état affiché et le compteur se mettent à jour tout seuls.
 *
 *   zone    : numéro de la pastille sur le schéma
 *   titre   : nom de la zone ; precision : complément affiché à côté
 *   videos  : vidéos par emplacement (null = non affiché)
 *   sponsor : null si libre, sinon le nom du sponsor
 *   note    : mention discrète sous le nom du sponsor (facultatif)
 */
const EMPLACEMENTS = [
  { zone: 1, titre: "Poitrine", precision: "partenaire principal", videos: 6, sponsor: null },
  { zone: 2, titre: "Haut du dos", precision: "le plus visible à vélo", videos: 4, sponsor: null },
  { zone: 3, titre: "Flancs", precision: "", videos: 3, sponsor: null },
  { zone: 3, titre: "Flancs", precision: "", videos: 3, sponsor: null },
  { zone: 4, titre: "Cuisses", precision: "", videos: 2, sponsor: null },
  { zone: 4, titre: "Cuisses", precision: "", videos: 2, sponsor: null },
  { zone: 5, titre: "Épaules et bas du dos", precision: "soutiens locaux", videos: 1, sponsor: null },
  { zone: 5, titre: "Épaules et bas du dos", precision: "soutiens locaux", videos: 1, sponsor: null },
  { zone: 5, titre: "Épaules et bas du dos", precision: "soutiens locaux", videos: 1, sponsor: null },
  { zone: 5, titre: "Épaules et bas du dos", precision: "soutiens locaux", videos: 1, sponsor: null },
  { zone: 6, titre: "Côté cœur", precision: "", videos: null, sponsor: "Papa & Maman, Papi & Mamie", note: "sponsors fondateurs" },
  { zone: 7, titre: "Poitrine", precision: "club", videos: null, sponsor: "TNT Ézanville" },
];

/* ---- Affichage (pas besoin de modifier ce qui suit) ---- */

(function () {
  const list = document.getElementById("slots-list");
  const count = document.getElementById("slots-count");
  if (!list || !count) return;

  const pluriel = (n, un, plusieurs) => n + " " + (n > 1 ? plusieurs : un);

  const libres = EMPLACEMENTS.filter((e) => !e.sponsor).length;
  count.innerHTML = "<strong>" + pluriel(libres, "emplacement libre", "emplacements libres") +
    "</strong> sur " + EMPLACEMENTS.length;

  // Regroupe par zone, dans l'ordre des numéros.
  const zones = new Map();
  EMPLACEMENTS.forEach((e) => {
    if (!zones.has(e.zone)) zones.set(e.zone, []);
    zones.get(e.zone).push(e);
  });

  [...zones.keys()].sort((a, b) => a - b).forEach((numero) => {
    const items = zones.get(numero);
    const ref = items[0];
    const n = items.length;

    const li = document.createElement("li");
    li.className = "slot";

    const pin = document.createElement("span");
    pin.className = "slot-pin";
    pin.textContent = numero;

    const body = document.createElement("div");
    body.className = "slot-body";

    const h = document.createElement("h3");
    h.className = "slot-title";
    h.textContent = ref.titre;
    if (ref.precision) {
      const p = document.createElement("span");
      p.className = "slot-precision";
      p.textContent = ", " + ref.precision;
      h.appendChild(p);
    }

    const meta = document.createElement("p");
    meta.className = "slot-meta";
    let texte = pluriel(n, "emplacement", "emplacements");
    if (ref.videos) {
      texte += " · " + pluriel(ref.videos, "vidéo", "vidéos") + (n > 1 ? " chacun" : "");
    }
    meta.textContent = texte;

    const states = document.createElement("ul");
    states.className = "slot-states";
    items.forEach((e) => {
      const s = document.createElement("li");
      const badge = document.createElement("span");
      badge.className = "state " + (e.sponsor ? "state-pris" : "state-libre");
      badge.textContent = e.sponsor ? "Pris" : "Libre";
      s.appendChild(badge);
      if (e.sponsor) {
        const who = document.createElement("span");
        who.className = "state-who";
        who.textContent = "« " + e.sponsor + " »";
        s.appendChild(who);
        if (e.note) {
          const note = document.createElement("span");
          note.className = "state-note";
          note.textContent = e.note;
          s.appendChild(note);
        }
      }
      states.appendChild(s);
    });

    body.append(h, meta, states);
    li.append(pin, body);
    list.appendChild(li);
  });
})();
