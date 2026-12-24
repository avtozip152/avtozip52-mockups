// Likes: kept in the browser and sent to the Google Form at once, on every click (no "send" step).
window.AVZ = (() => {
  const TO = 'https://docs.google.com/forms/d/e/1FAIpQLSdDyR2L03eDV2vnREUxXrFaJq3qqqMn7oc-Mw8ZTj-zstrt5A/formResponse';
  const F = { who: 'entry.415237271', votes: 'entry.1549026468', change: 'entry.1667434672', device: 'entry.1947822094' };
  const K = 'avz-votes', W = 'avz-guest';
  let mem = [];
  const get = () => { try { return JSON.parse(localStorage.getItem(K)) || mem; } catch (e) { return mem; } };
  const set = a => { mem = a; try { localStorage.setItem(K, JSON.stringify(a)); } catch (e) {} };
  const guest = () => {
    let g = '';
    try { g = localStorage.getItem(W) || ''; } catch (e) {}
    if (!g) { g = 'Гость ' + (1000 + Math.floor(Math.random() * 9000)); try { localStorage.setItem(W, g); } catch (e) {} }
    return g;
  };
  function send(a, change) {
    const body = new URLSearchParams();
    body.set(F.who, guest());
    body.set(F.votes, a.length ? a.join(', ') : 'ничего');
    body.set(F.change, change);
    body.set(F.device, innerWidth < 760 ? 'телефон' : 'компьютер');
    // Google Forms gives no CORS answer: "no-cors" sends it, the reply is opaque
    fetch(TO, { method: 'POST', mode: 'no-cors', body, keepalive: true }).catch(() => {});
  }
  function toggle(n, name) {
    let a = get();
    const on = !a.includes(n);
    a = on ? a.concat(n).sort((x, y) => x - y) : a.filter(x => x !== n);
    set(a);
    send(a, (on ? '♥ ' : 'снят ♥ ') + n + ' — ' + name);
    return on;
  }
  return { get, toggle };
})();
