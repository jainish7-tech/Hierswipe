/**
 * HireSwipe — Interactive Swipe Card Deck (Drag-to-swipe + Accept/Reject Buttons + Keyboard)
 */
window.initSwipeDeck = function (options) {
  const deck = document.getElementById(options.deckId || 'swipeDeck');
  const actionsBar = document.getElementById(options.actionsId || 'swipeActions');
  const emptyBox = document.getElementById(options.emptyId || 'swipeEmpty');
  const btnAccept = document.getElementById('btnSwipeAccept');
  const btnReject = document.getElementById('btnSwipeReject');
  const btnDetails = document.getElementById('btnSwipeDetails');

  if (!deck) return;

  let items = Array.isArray(options.items) ? options.items.slice() : [];
  let busy = false;

  function currentItem() {
    return items.length > 0 ? items[0] : null;
  }

  function renderCurrent() {
    deck.innerHTML = '';
    const item = currentItem();
    if (!item) {
      if (actionsBar) actionsBar.classList.add('d-none');
      if (emptyBox) emptyBox.classList.remove('d-none');
      return;
    }
    if (actionsBar) actionsBar.classList.remove('d-none');
    if (emptyBox) emptyBox.classList.add('d-none');

    const card = document.createElement('div');
    card.className = 'hs-swipe-card';
    card.innerHTML = options.renderCard(item);
    deck.appendChild(card);

    // Update counter if present
    const counter = document.getElementById('swipeCounter');
    if (counter) {
      counter.textContent = `${items.length} remaining`;
    }

    attachDrag(card, item);
  }

  function attachDrag(card, item) {
    let startX = 0, currentX = 0, dragging = false;
    const likeStamp = card.querySelector('.hs-swipe-stamp.like');
    const nopeStamp = card.querySelector('.hs-swipe-stamp.nope');

    card.addEventListener('pointerdown', (e) => {
      if (busy || e.target.closest('button, a')) return;
      dragging = true;
      startX = e.clientX;
      currentX = 0;
      card.classList.add('dragging');
      card.setPointerCapture(e.pointerId);
    });

    card.addEventListener('pointermove', (e) => {
      if (!dragging) return;
      currentX = e.clientX - startX;
      const rot = currentX * 0.045;
      card.style.transform = `translateX(${currentX}px) rotate(${rot}deg)`;
      const ratio = Math.min(1, Math.abs(currentX) / 110);
      if (likeStamp) likeStamp.style.opacity = currentX > 15 ? ratio : 0;
      if (nopeStamp) nopeStamp.style.opacity = currentX < -15 ? ratio : 0;
    });

    function finishDrag() {
      if (!dragging) return;
      dragging = false;
      card.classList.remove('dragging');
      if (currentX > 95) {
        triggerAction('accepted');
      } else if (currentX < -95) {
        triggerAction('rejected');
      } else {
        card.style.transform = '';
        if (likeStamp) likeStamp.style.opacity = 0;
        if (nopeStamp) nopeStamp.style.opacity = 0;
      }
    }

    card.addEventListener('pointerup', finishDrag);
    card.addEventListener('pointercancel', finishDrag);
  }

  async function triggerAction(action) {
    const item = currentItem();
    if (!item || busy) return;
    busy = true;

    const card = deck.querySelector('.hs-swipe-card');
    if (card) {
      const likeStamp = card.querySelector('.hs-swipe-stamp.like');
      const nopeStamp = card.querySelector('.hs-swipe-stamp.nope');
      if (action === 'accepted' && likeStamp) likeStamp.style.opacity = 1;
      if (action === 'rejected' && nopeStamp) nopeStamp.style.opacity = 1;
      card.classList.add(action === 'accepted' ? 'fly-right' : 'fly-left');
    }

    try {
      const res = await HireSwipe.postJson(options.endpoint, {
        role: options.role,
        target_id: item.id,
        action: action
      });

      if (!res.ok) {
        HireSwipe.toast(res.message || 'Something went wrong please try again later.', 'danger');
        if (card) {
          card.classList.remove('fly-right', 'fly-left');
          card.style.transform = '';
        }
        busy = false;
        return;
      }

      setTimeout(() => {
        items.shift();
        renderCurrent();
        busy = false;

        if (res.matched) {
          HireSwipe.showMatchModal(res.match_message || "Both sides showed interest! Your video interview link is now ready.");
        } else if (action === 'accepted') {
          HireSwipe.toast(res.message || 'Interest saved!', 'success');
        } else {
          HireSwipe.toast(res.message || 'Skipped — won\'t be shown again.', 'info');
        }
      }, 260);
    } catch (err) {
      HireSwipe.toast('Something went wrong please try again later.', 'danger');
      if (card) {
        card.classList.remove('fly-right', 'fly-left');
        card.style.transform = '';
      }
      busy = false;
    }
  }

  if (btnAccept) btnAccept.addEventListener('click', () => triggerAction('accepted'));
  if (btnReject) btnReject.addEventListener('click', () => triggerAction('rejected'));
  if (btnDetails && typeof options.onDetails === 'function') {
    btnDetails.addEventListener('click', () => {
      const item = currentItem();
      if (item) options.onDetails(item);
    });
  }

  // Keyboard arrows support (left = reject, right = accept)
  document.addEventListener('keydown', (e) => {
    if (e.target.closest('input, textarea, select') || document.querySelector('.modal.show')) return;
    if (e.key === 'ArrowRight') triggerAction('accepted');
    if (e.key === 'ArrowLeft') triggerAction('rejected');
  });

  renderCurrent();
};
