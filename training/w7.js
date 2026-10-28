Widgets.squashunroll = (b, UI) => {
  const N = 60, pts = Array.from({ length: N }, (_, i) => i / (N - 1));
  const colors = ["#e8481c", "#1f7a52", "#1f6f8b", "#6b4fbb"];
  const svgEl = UI.svg(b, 420, 230), o = UI.out(b);
  let mode = "rolled";
  const wrap = UI.buttons(b, [
    ["Rolled (original data)", () => { mode = "rolled"; draw(); }, true],
    ["Squash flat (linear)", () => { mode = "squash"; draw(); }, true],
    ["Unroll (geometric)", () => { mode = "unroll"; draw(); }, true]
  ]);
  wrap.children[0].classList.add("on");
  function draw() {
    const cx = 140, cy = 115;
    const shapes = pts.map(t => {
      const cls = Math.min(3, Math.floor(t * 4));
      let x, y;
      if (mode === "rolled") { const r = 18 + 95 * t, th = t * 4 * Math.PI; x = cx + r * Math.cos(th); y = cy + r * Math.sin(th) * 0.85; }
      else if (mode === "squash") { const r = 18 + 95 * t, th = t * 4 * Math.PI; x = cx + r * Math.cos(th); y = cy; }
      else { x = 40 + t * 330; y = cy; }
      return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="5" fill="${colors[cls]}" fill-opacity=".85"/>`;
    }).join("");
    svgEl.innerHTML = shapes + `<text x="10" y="215" font-size="11" fill="#6f685b">4 classes, one color each &mdash; click a button above to change the view</text>`;
    o.innerHTML = mode === "rolled"
      ? "<b>Original manifold:</b> a curved, twisted shape. Each color is one class; classes sit along the curve in order and never touch."
      : mode === "squash"
      ? "<b>Linear squash:</b> every point is pressed straight down. Points from different turns of the roll land on top of each other &mdash; colors mix, and the network can no longer tell classes apart."
      : "<b>Geometric unroll:</b> the network traces the curve and lays it flat. Order is preserved end to end, so every class keeps its own clean band.";
  }
  draw();
};
