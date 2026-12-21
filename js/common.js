// 共用：導覽列上的「比較／收藏／預約」按鈕與計數
function headerAction(kind) {
  const fnName = { compare: 'openCompareModal', fav: 'openFavoritesModal', bookings: 'openBookingsModal' }[kind];
  if (typeof window[fnName] === 'function') window[fnName]();
  else location.href = 'adopt.html?open=' + kind;
}

document.addEventListener('DOMContentLoaded', () => {
  const count = key => {
    try { return JSON.parse(localStorage.getItem(key) || '[]').length; } catch (e) { return 0; }
  };
  const set = (id, n) => { const el = document.getElementById(id); if (el) el.textContent = n; };
  set('compare-badge', count('pawpro_compare'));
  set('fav-badge', count('pawpro_favs'));
  set('booking-badge', count('pawpro_bookings'));
});
