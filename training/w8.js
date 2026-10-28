Widgets.paradigms = (b, UI) => {
  const P = [
    { k: "Linear", model: "The Squash", how: "Projects high-dimensional data directly onto a flat, lower-dimensional plane. Rigid: forces overlapping data layers to crush into one another.", use: "PCA, basic statistics, early preprocessing.", icon: "squash" },
    { k: "Geometric", model: "The Unroll", how: "Uses non-linear functions to smoothly untangle and unroll curved data manifolds without letting distinct classes touch.", use: "ResNets, CNNs, standard deep learning.", icon: "unroll" },
    { k: "Probabilistic", model: "The Cloud", how: "Maps data into overlapping probability distributions instead of exact points, creating smooth transitions between concepts.", use: "VAEs, diffusion models (image generation).", icon: "cloud" },
    { k: "Discrete", model: "The Pigeonhole", how: "Forces continuous coordinates to snap to the nearest entry in a finite, pre-learned codebook, discarding microscopic variation.", use: "LLM tokenization, VQ-VAEs, audio compression.", icon: "grid" },
    { k: "Topological", model: "The Structure", how: "Ignores exact distances and shapes; compresses data by keeping only unchangeable structural features such as holes and loops.", use: "Topological data analysis, noisy sensor data.", icon: "donut" },
    { k: "Spectral", model: "The Network", how: "Compresses data by how entities connect to each other, not by what they individually look like.", use: "Graph neural networks: social networks, molecules.", icon: "graph" }
  ];
  const nav = UI.buttons(b, P.map((p, i) => [p.k, () => show(i), true]));
  nav.children[0].classList.add("on");
  const svgEl = UI.svg(b, 420, 130), o = UI.out(b);
  function icon(name) {
    const cx = 210, cy = 65, c = "#1a1815", a = "#e8481c", g = "#1f7a52", cy2 = "#1f6f8b", v = "#6b4fbb";
    if (name === "squash") return `<line x1="60" y1="${cy}" x2="360" y2="${cy}" stroke="${a}" stroke-width="4"/>` +
      [0, 1, 2, 3].map(i => `<circle cx="${100 + i * 60}" cy="${cy}" r="7" fill="${[a, g, cy2, v][i]}"/>`).join("");
    if (name === "unroll") return `<path d="M60 90 Q140 20 210 65 T360 40" fill="none" stroke="${c}" stroke-width="2"/>` +
      [0, 1, 2, 3].map(i => { const t = i / 3; return `<circle cx="${60 + t * 300}" cy="${90 - t * 60 + Math.sin(t * 3) * 15}" r="7" fill="${[a, g, cy2, v][i]}"/>`; }).join("");
    if (name === "cloud") return [0, 1, 2].map(i => `<circle cx="${150 + i * 60}" cy="${cy}" r="30" fill="${[a, g, cy2][i]}" fill-opacity=".3" stroke="${[a, g, cy2][i]}"/>`).join("");
    if (name === "grid") return [0, 1, 2, 3, 4].map(r => [0, 1, 2, 3, 4].map(cc => `<circle cx="${100 + cc * 40}" cy="${25 + r * 25}" r="3" fill="${r === 2 && cc === 2 ? a : "#d8d2c4"}"/>`).join("")).join("") +
      `<circle cx="180" cy="75" r="9" fill="none" stroke="${a}" stroke-width="2"/>`;
    if (name === "donut") return `<circle cx="${cx}" cy="${cy}" r="45" fill="none" stroke="${g}" stroke-width="18"/><circle cx="${cx}" cy="${cy}" r="45" fill="none" stroke="${c}" stroke-width="1"/>`;
    if (name === "graph") return `<line x1="130" y1="90" x2="210" y2="30" stroke="${c}"/><line x1="210" y1="30" x2="300" y2="90" stroke="${c}"/><line x1="130" y1="90" x2="300" y2="90" stroke="${c}"/><line x1="210" y1="30" x2="210" y2="95" stroke="${c}"/>` +
      [[130, 90], [210, 30], [300, 90], [210, 95]].map((p, i) => `<circle cx="${p[0]}" cy="${p[1]}" r="8" fill="${[a, g, cy2, v][i]}"/>`).join("");
    return "";
  }
  function show(i) {
    const p = P[i];
    svgEl.innerHTML = icon(p.icon);
    o.innerHTML = `<b>${p.k} &mdash; ${p.model}</b><br>${p.how}<br><i style="color:var(--dim)">Used in: ${p.use}</i>`;
  }
  show(0);
};
