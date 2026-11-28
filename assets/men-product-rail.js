import { Component } from '@theme/component';

/**
 * Interactive filter & sort controller for Men's product showcase rails.
 * Supports category pills, price range filtering, and price sorting.
 */
class MenProductRail extends Component {
  /** @type {string} */
  #selectedCategory = 'all';

  /** @type {string} */
  #selectedPrice = 'all';

  /** @type {string} */
  #selectedSort = 'featured';

  connectedCallback() {
    super.connectedCallback();
    const cards = this.refs['productCard[]'] || [];
    cards.forEach((card, index) => {
      if (card instanceof HTMLElement && !card.dataset.originalIndex) {
        card.dataset.originalIndex = String(index);
      }
    });
  }

  /**
   * @param {Event} event
   */
  filterCategory(event) {
    const button = event.currentTarget;
    if (!(button instanceof HTMLButtonElement)) return;

    this.#selectedCategory = button.dataset.category || 'all';
    const filterButtons = this.refs['filterButton[]'] || [];
    for (const btn of filterButtons) {
      if (!(btn instanceof HTMLButtonElement)) continue;
      const active = btn === button;
      btn.setAttribute('aria-pressed', String(active));
      btn.classList.toggle('is-active', active);
    }

    this.#applyFiltersAndSort();
  }

  /**
   * @param {Event} event
   */
  filterPrice(event) {
    const select = event.currentTarget;
    if (!(select instanceof HTMLSelectElement)) return;
    this.#selectedPrice = select.value || 'all';
    this.#applyFiltersAndSort();
  }

  /**
   * @param {Event} event
   */
  sortProducts(event) {
    const select = event.currentTarget;
    if (!(select instanceof HTMLSelectElement)) return;
    this.#selectedSort = select.value || 'featured';
    this.#applyFiltersAndSort();
  }

  resetFilters() {
    this.#selectedCategory = 'all';
    this.#selectedPrice = 'all';
    this.#selectedSort = 'featured';

    const filterButtons = this.refs['filterButton[]'] || [];
    for (const btn of filterButtons) {
      if (!(btn instanceof HTMLButtonElement)) continue;
      const isAll = btn.dataset.category === 'all';
      btn.setAttribute('aria-pressed', String(isAll));
      btn.classList.toggle('is-active', isAll);
    }

    if (this.refs.priceSelect instanceof HTMLSelectElement) {
      this.refs.priceSelect.value = 'all';
    }
    if (this.refs.sortSelect instanceof HTMLSelectElement) {
      this.refs.sortSelect.value = 'featured';
    }

    this.#applyFiltersAndSort();
  }

  #applyFiltersAndSort() {
    const track = this.refs.track;
    const cards = Array.from(this.refs['productCard[]'] || []).filter(
      (el) => el instanceof HTMLElement
    );

    if (track instanceof HTMLElement && cards.length > 0) {
      const sorted = [...cards].sort((a, b) => {
        if (this.#selectedSort === 'price-asc') {
          return Number(a.dataset.price || 0) - Number(b.dataset.price || 0);
        }
        if (this.#selectedSort === 'price-desc') {
          return Number(b.dataset.price || 0) - Number(a.dataset.price || 0);
        }
        return Number(a.dataset.originalIndex || 0) - Number(b.dataset.originalIndex || 0);
      });
      for (const card of sorted) {
        track.appendChild(card);
      }
    }

    let visibleCount = 0;
    for (const card of cards) {
      const cat = card.dataset.category || '';
      const price = Number(card.dataset.price || 0);

      const matchCat = this.#selectedCategory === 'all' || cat === this.#selectedCategory;
      const matchPrice = this.#matchesPriceRange(price, this.#selectedPrice);
      const visible = matchCat && matchPrice;

      card.hidden = !visible;
      if (visible) visibleCount += 1;
    }

    if (this.refs.filterStatus instanceof HTMLElement) {
      const template = this.refs.filterStatus.dataset.countTemplate || '{{ count }} pieces';
      this.refs.filterStatus.textContent = template.replace('{{ count }}', String(visibleCount));
    }

    if (this.refs.emptyState instanceof HTMLElement) {
      this.refs.emptyState.hidden = visibleCount > 0;
    }
  }

  /**
   * @param {number} price
   * @param {string} range
   */
  #matchesPriceRange(price, range) {
    if (range === 'all' || !price) return true;
    if (range === 'under-5000') return price < 5000;
    if (range === '5000-10000') return price >= 5000 && price <= 10000;
    if (range === '10000-15000') return price > 10000 && price <= 15000;
    if (range === 'above-15000') return price > 15000;
    return true;
  }
}

if (!customElements.get('men-product-rail')) {
  customElements.define('men-product-rail', MenProductRail);
}
