class MoldRiskLegend extends HTMLElement {
  setConfig(config) {}
  connectedCallback() {
    if (this._rendered) return;
    this._rendered = true;
    const levels = [
      { label: 'Low', range: '0–40%', color: '#4caf50' },
      { label: 'Moderate', range: '40–70%', color: '#ffc107' },
      { label: 'High', range: '70–85%', color: '#ff9800' },
      { label: 'Critical', range: '85–100%', color: '#f44336' },
    ];
    const card = document.createElement('ha-card');
    card.style.cssText = 'background:transparent;box-shadow:none;padding:4px 0;';
    const wrap = document.createElement('div');
    wrap.style.cssText = 'display:flex;flex-direction:column;align-items:center;gap:6px;padding:0 8px;';
    [[0,1],[2,3]].forEach(pair => {
      const row = document.createElement('div');
      row.style.cssText = 'display:flex;justify-content:center;align-items:center;gap:20px;font-size:12px;font-weight:500;';
      pair.forEach(i => {
        const l = levels[i];
        const span = document.createElement('span');
        span.style.cssText = 'display:flex;align-items:center;gap:5px;color:' + l.color + ';white-space:nowrap;';
        const svg = document.createElementNS('http://www.w3.org/2000/svg','svg');
        svg.setAttribute('width','10'); svg.setAttribute('height','10');
        const circle = document.createElementNS('http://www.w3.org/2000/svg','circle');
        circle.setAttribute('cx','5'); circle.setAttribute('cy','5');
        circle.setAttribute('r','5'); circle.setAttribute('fill', l.color);
        svg.appendChild(circle);
        span.appendChild(svg);
        const text = document.createElement('span');
        text.innerHTML = l.label + ' <span style="opacity:0.6;font-size:11px">' + l.range + '</span>';
        span.appendChild(text);
        row.appendChild(span);
      });
      wrap.appendChild(row);
    });
    card.appendChild(wrap);
    this.appendChild(card);
  }
}
customElements.define('mold-risk-legend', MoldRiskLegend);