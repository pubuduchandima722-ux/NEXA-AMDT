// roomservice.js - extracted from inline script in roomservice.html
// Initializes modal/menu behavior, keeps selections per tab, and shows confirmation popup
(function () {
    'use strict';

    // DOM-ready helper
    function ready(fn) {
        if (document.readyState !== 'loading') fn(); else document.addEventListener('DOMContentLoaded', fn);
    }

    ready(function () {
        const orderNowButtons = document.querySelectorAll('.room-service-ordering-content-section-button');
        const modal = document.getElementById('menuModal');
        const menuClose = document.getElementById('menuClose');
        const menuTabs = document.querySelectorAll('.menu-tab');
        const menuList = document.getElementById('menuList');
        const orderButtonDisabled = document.getElementById('orderButtonDisabled');
        const orderButtonActive = document.getElementById('orderButtonActive');
        const confirmationPopup = document.getElementById('orderConfirmationPopup');
        const housekeepingPopup = document.getElementById('housekeepingPopup');

        const foodItems = ['Rice and Curry', 'Grilled Chicken', 'Pasta', 'Salad', 'Burger'];
        const bevItems = ['Tea', 'Coffee', 'Soda', 'Juice', 'Water'];

        const cart = { food: new Set(), beverages: new Set() };

        function renderList(tab) {
            menuList.innerHTML = '';
            const items = tab === 'food' ? foodItems : bevItems;
            items.forEach((name, idx) => {
                const row = document.createElement('div');
                row.className = (tab === 'food' ? 'food-menu-item' : 'beverages-menu-item') + ' menu-row';
                const key = `${tab}::${idx}`;
                const isAdded = cart[tab].has(key);
                row.innerHTML = `
          <div class="menu-item-image" aria-hidden="true"></div>
          <div class="menu-item-name">${name}</div>
          <div class="menu-item-action">
            <div class="menu-item-button">
              <button class="add-btn ${isAdded ? 'added remove-style' : ''}" data-key="${key}" aria-pressed="${isAdded}" aria-label="Add ${name}">
                ${isAdded ? '<span class="minus">−</span>' : '<span class="plus">+</span>'}
              </button>
            </div>
          </div>
        `;
                menuList.appendChild(row);
            });
            attachAddListeners();
            updateOrderState();
        }

        function attachAddListeners() {
            menuList.querySelectorAll('.add-btn').forEach(btn => {
                btn.addEventListener('click', () => {
                    const key = btn.dataset.key;
                    const [tab] = key.split('::');
                    const isNow = btn.classList.toggle('added');
                    if (isNow) {
                        btn.classList.add('remove-style');
                        btn.innerHTML = '<span class="minus">−</span>';
                        btn.setAttribute('aria-pressed', 'true');
                        cart[tab].add(key);
                    } else {
                        btn.classList.remove('remove-style');
                        btn.innerHTML = '<span class="plus">+</span>';
                        btn.removeAttribute('aria-pressed');
                        cart[tab].delete(key);
                    }
                    updateOrderState();
                });
            });
        }

        function updateOrderState() {
            const count = cart.food.size + cart.beverages.size;
            if (count > 0) {
                orderButtonDisabled.style.display = 'none';
                orderButtonActive.style.display = 'flex';
                orderButtonActive.setAttribute('aria-disabled', 'false');
                orderButtonDisabled.setAttribute('aria-disabled', 'true');
            } else {
                orderButtonDisabled.style.display = 'flex';
                orderButtonActive.style.display = 'none';
                orderButtonActive.setAttribute('aria-disabled', 'true');
                orderButtonDisabled.setAttribute('aria-disabled', 'true');
            }
        }

        // Attach actions to the section buttons. Only "Order" opens the modal;
        // only "Request" shows the housekeeping popup.
        document.querySelectorAll('.room-service-ordering-content-section-button').forEach(el => {
            const text = el.textContent ? el.textContent.trim().toLowerCase() : '';
            if (text.includes('order')) {
                el.addEventListener('click', () => {
                    modal.style.display = 'flex';
                    modal.setAttribute('aria-hidden', 'false');
                    menuTabs.forEach(t => t.classList.remove('active'));
                    if (menuTabs[0]) menuTabs[0].classList.add('active');
                    renderList('food');
                });
            } else if (text.includes('request')) {
                el.addEventListener('click', () => {
                    if (housekeepingPopup) {
                        housekeepingPopup.style.display = 'flex';
                        housekeepingPopup.setAttribute('aria-hidden', 'false');
                        setTimeout(() => {
                            housekeepingPopup.style.display = 'none';
                            housekeepingPopup.setAttribute('aria-hidden', 'true');
                        }, 3000);
                    }
                });
            }
        });

        // Close modal
        if (menuClose) menuClose.addEventListener('click', () => {
            modal.style.display = 'none';
            modal.setAttribute('aria-hidden', 'true');
        });

        // tab switching preserves cart state because renderList reads from cart
        menuTabs.forEach(tab => {
            tab.addEventListener('click', () => {
                menuTabs.forEach(t => t.classList.remove('active'));
                tab.classList.add('active');
                renderList(tab.dataset.tab);
            });
        });

        // Place order: show confirmation popup for 3s, then clear cart and close modal
        if (orderButtonActive) orderButtonActive.addEventListener('click', () => {
            confirmationPopup.style.display = 'flex';
            confirmationPopup.setAttribute('aria-hidden', 'false');

            setTimeout(() => {
                confirmationPopup.style.display = 'none';
                confirmationPopup.setAttribute('aria-hidden', 'true');
                cart.food.clear();
                cart.beverages.clear();
                modal.style.display = 'none';
                modal.setAttribute('aria-hidden', 'true');
                updateOrderState();
            }, 3000);
        });

    });
})();
