(function () {
  var bank = 1420;
  var statusFilter = 'all';
  var selId = '#4821';
  var rows = [
    { id: '#4821', name: 'Client A', device: 'Fire TV', days: 12 },
    { id: '#4819', name: 'Client B', device: 'Android TV', days: 28 },
    { id: '#4814', name: 'Client C', device: 'Apple TV', days: 4 },
    { id: '#4808', name: 'Client D', device: 'Windows', days: 45 },
    { id: '#4802', name: 'Client E', device: 'Kodi', days: 0 }
  ];
  function stOf(d) { return d <= 0 ? 'expired' : (d <= 7 ? 'expiring' : 'active'); }
  function toast(msg) {
    var t = document.getElementById('hd-toast');
    if (!t) return;
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(t._tm);
    t._tm = setTimeout(function () { t.classList.remove('show'); }, 2200);
  }
  function switchHd(tab) {
    document.querySelectorAll('.hd-tab').forEach(function (b) { b.classList.toggle('active', b.getAttribute('data-hd') === tab); });
    document.querySelectorAll('.hd-pane').forEach(function (p) { p.classList.toggle('active', p.id === 'hd-pane-' + tab); });
  }
  document.querySelectorAll('.hd-tab').forEach(function (b) {
    b.addEventListener('click', function () { switchHd(b.getAttribute('data-hd')); });
  });
  function renderTbl() {
    var q = (document.getElementById('hd-search').value || '').trim().toLowerCase();
    var tb = document.getElementById('hd-tbody');
    tb.innerHTML = '';
    rows.filter(function (r) {
      if (statusFilter !== 'all' && stOf(r.days) !== statusFilter) return false;
      if (q && (r.name + ' ' + r.id + ' ' + r.device).toLowerCase().indexOf(q) === -1) return false;
      return true;
    }).forEach(function (r) {
      var st = stOf(r.days);
      var lbl = st === 'active' ? 'Active' : (st === 'expiring' ? 'Expiring' : 'Expired');
      var tr = document.createElement('tr');
      tr.innerHTML =
        '<td><strong>' + r.name + '</strong> <span class="hd-sub">' + r.id + '</span></td>' +
        '<td>' + r.device + '</td>' +
        '<td><b>' + r.days + 'd</b> <span class="hd-st ' + st + '">' + lbl + '</span></td>' +
        '<td><div class="hd-acts"><button type="button" class="hd-b-teal" data-hd-top="' + r.id + '">+30d</button><button type="button" class="hd-b-out" data-hd-acc="' + r.id + '">Copy access</button></div></td>';
      tb.appendChild(tr);
    });
    document.getElementById('hd-bank').textContent = bank.toLocaleString() + ' days';
    document.getElementById('hd-count').textContent = String(rows.length);
  }
  document.querySelectorAll('.hd-pill').forEach(function (p) {
    p.addEventListener('click', function () {
      statusFilter = p.getAttribute('data-hs');
      document.querySelectorAll('.hd-pill').forEach(function (x) { x.classList.toggle('active', x === p); });
      renderTbl();
    });
  });
  document.getElementById('hd-search').addEventListener('input', renderTbl);
  document.getElementById('hd-tbody').addEventListener('click', function (e) {
    var top = e.target.closest('[data-hd-top]');
    var acc = e.target.closest('[data-hd-acc]');
    if (top) {
      var r = rows.find(function (x) { return x.id === top.getAttribute('data-hd-top'); });
      if (r) { r.days += 30; bank = Math.max(0, bank - 30); renderTbl(); renderAccess(); toast('Added +30 days to ' + r.name + ' (demo)'); }
    }
    if (acc) {
      selId = acc.getAttribute('data-hd-acc');
      document.getElementById('hd-acc-select').value = selId;
      renderAccess();
      switchHd('access');
    }
  });
  function renderAccess() {
    var sel = document.getElementById('hd-acc-select');
    if (!sel.options.length) {
      rows.forEach(function (r) {
        var opt = document.createElement('option');
        opt.value = r.id;
        opt.textContent = r.name + ' (' + r.id + ', ' + r.device + ')';
        sel.appendChild(opt);
      });
    }
    var r = rows.find(function (x) { return x.id === selId; }) || rows[0];
    var num = r.id.replace('#', '');
    document.getElementById('hd-acc-title').textContent = 'Copy access for ' + r.name + ' (' + r.id + ')';
    document.getElementById('hd-f-m3u').textContent = 'https://live.cordless.show/m3u/' + num;
    document.getElementById('hd-f-login').textContent = 'line_' + num + ' / TV' + num + 'x9';
    document.getElementById('hd-msg-pre').textContent =
      'Hi ' + r.name + ',\n\nYour Brand TV line (' + r.id + ') is active for ' + r.days + ' days.\n' +
      'Entry link: https://live.cordless.show/m3u/' + num + '\n' +
      'FireStick code: 482190\n' +
      'Portal login: line_' + num + ' / TV' + num + 'x9';
  }
  document.getElementById('hd-acc-select').addEventListener('change', function () { selId = this.value; renderAccess(); });
  document.getElementById('hd-copy-btn').addEventListener('click', function () {
    if (navigator.clipboard) navigator.clipboard.writeText(document.getElementById('hd-msg-pre').textContent).catch(function () {});
    toast('Copied sample access message');
  });
  function renderCalc() {
    var d = parseInt(document.getElementById('hd-c-days').value, 10) || 2000;
    var ret = parseFloat(document.getElementById('hd-c-retail').value) || 13.35;
    var rate = d >= 5000 ? 0.22 : (d >= 2000 ? 0.28 : (d >= 500 ? 0.35 : 0.45));
    var cost = d * rate;
    var rev = (d / 30) * ret;
    var prof = rev - cost;
    var marg = rev > 0 ? (prof / rev) * 100 : 0;
    function fm(n) { return (n < 0 ? '-$' : '$') + Math.abs(n).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }); }
    document.getElementById('hd-c-days-lbl').textContent = d.toLocaleString();
    document.getElementById('hd-o-cost').textContent = fm(cost);
    document.getElementById('hd-o-rev').textContent = fm(rev);
    document.getElementById('hd-o-prof').textContent = fm(prof);
    document.getElementById('hd-o-marg').textContent = marg.toFixed(1) + '%';
    document.querySelectorAll('.hd-tier').forEach(function (t) {
      t.classList.toggle('active', parseFloat(t.getAttribute('data-rate')) === rate);
    });
  }
  document.querySelectorAll('.hd-tier').forEach(function (t) {
    t.addEventListener('click', function () { document.getElementById('hd-c-days').value = t.getAttribute('data-days'); renderCalc(); });
  });
  document.getElementById('hd-c-days').addEventListener('input', renderCalc);
  document.getElementById('hd-c-retail').addEventListener('input', renderCalc);
  renderTbl(); renderAccess(); renderCalc();
})();
