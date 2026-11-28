import { Component } from '@theme/component';

/**
 * Interactive department showcase controller for category filtering,
 * price range filtering, sorting, and native <dialog> quick-view inspection.
 */
class DepartmentShowcase extends Component {
  /** @type {AbortController | null} */
  #abortController = null;

  /** @type {HTMLElement | null} */
  #lastTrigger = null;

  /** @type {string} */
  #selectedCategory = 'all';

  /** @type {string} */
  #selectedPrice = 'all';

  /** @type {string} */
  #selectedSort = 'featured';

  connectedCallback() {
    super.connectedCallback();
    this.#abortController?.abort();
    this.#abortController = new AbortController();

    const { signal } = this.#abortController;
    const dialog = this.refs.quickViewDialog;

    const cards = this.refs['productCard[]'] || [];
    cards.forEach((card, index) => {
      if (card instanceof HTMLElement && !card.dataset.originalIndex) {
        card.dataset.originalIndex = String(index);
      }
    });

    if (dialog instanceof HTMLDialogElement) {
      dialog.addEventListener(
        'close',
        () => {
          if (this.#lastTrigger instanceof HTMLElement && this.#lastTrigger.isConnected) {
            this.#lastTrigger.focus();
          }
          this.#lastTrigger = null;
        },
        { signal }
      );

      dialog.addEventListener(
        'click',
        (event) => {
          if (event.target === dialog) {
            dialog.close();
          }
        },
        { signal }
      );
    }
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    this.#abortController?.abort();
    this.#abortController = null;
  }

  /**
   * Filters visible product cards by category.
   * @param {Event} event
   */
  filterCategory(event) {
    const button = event.currentTarget;
    if (!(button instanceof HTMLButtonElement)) return;

    this.#selectedCategory = button.dataset.category || 'all';
    const filterButtons = this.refs['filterButton[]'] || [];

    for (const btn of filterButtons) {
      if (!(btn instanceof HTMLButtonElement)) continue;
      const isSelected = btn === button;
      btn.setAttribute('aria-pressed', String(isSelected));
      btn.classList.toggle('is-active', isSelected);
    }

    this.#applyFiltersAndSort();
  }

  /**
   * Filters visible product cards by price range.
   * @param {Event} event
   */
  filterPrice(event) {
    const select = event.currentTarget;
    if (!(select instanceof HTMLSelectElement)) return;
    this.#selectedPrice = select.value || 'all';
    this.#applyFiltersAndSort();
  }

  /**
   * Sorts product cards by featured order or price.
   * @param {Event} event
   */
  sortProducts(event) {
    const select = event.currentTarget;
    if (!(select instanceof HTMLSelectElement)) return;
    this.#selectedSort = select.value || 'featured';
    this.#applyFiltersAndSort();
  }

  /**
   * Resets all active filters and sorting back to default.
   */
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
    const grid = this.refs.productGrid;
    const cards = Array.from(this.refs['productCard[]'] || []).filter(
      (el) => el instanceof HTMLElement
    );

    if (grid instanceof HTMLElement && cards.length > 0) {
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
        grid.appendChild(card);
      }
    }

    let visibleCount = 0;
    for (const card of cards) {
      const cardCategory = card.dataset.category || '';
      const price = Number(card.dataset.price || 0);

      const matchesCategory =
        this.#selectedCategory === 'all' || cardCategory === this.#selectedCategory;
      const matchesPrice = this.#matchesPriceRange(price, this.#selectedPrice);

      const visible = matchesCategory && matchesPrice;
      card.hidden = !visible;
      if (visible) visibleCount += 1;
    }

    const status = this.refs.filterStatus;
    if (status instanceof HTMLElement) {
      const template = status.dataset.countTemplate || '{{ count }} pieces';
      status.textContent = template.replace('{{ count }}', String(visibleCount));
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

  /**
   * Opens the quick-view dialog populated from the clicked card's data attributes.
   * @param {Event} event
   */
  openQuickView(event) {
    const trigger = event.currentTarget;
    if (!(trigger instanceof HTMLElement)) return;

    const dialog = this.refs.quickViewDialog;
    if (!(dialog instanceof HTMLDialogElement)) return;

    this.#lastTrigger = trigger;

    const {
      title = '',
      category = '',
      price = '',
      comparePrice = '',
      material = '',
      description = '',
      image = '',
      imageAlt = '',
      url = ''
    } = trigger.dataset;

    if (this.refs.qvCategory instanceof HTMLElement) {
      this.refs.qvCategory.textContent = category;
    }
    if (this.refs.qvTitle instanceof HTMLElement) {
      this.refs.qvTitle.textContent = title;
    }
    if (this.refs.qvPrice instanceof HTMLElement) {
      this.refs.qvPrice.textContent = price;
    }
    if (this.refs.qvComparePrice instanceof HTMLElement) {
      this.refs.qvComparePrice.textContent = comparePrice;
      this.refs.qvComparePrice.hidden = !comparePrice;
    }
    if (this.refs.qvMaterial instanceof HTMLElement) {
      this.refs.qvMaterial.textContent = material;
      this.refs.qvMaterial.hidden = !material;
    }
    if (this.refs.qvDescription instanceof HTMLElement) {
      this.refs.qvDescription.textContent = description;
      this.refs.qvDescription.hidden = !description;
    }
    if (this.refs.qvImage instanceof HTMLImageElement) {
      this.refs.qvImage.src = image;
      this.refs.qvImage.alt = imageAlt || title;
    }
    if (this.refs.qvLink instanceof HTMLAnchorElement) {
      if (url) {
        this.refs.qvLink.href = url;
        this.refs.qvLink.hidden = false;
      } else {
        this.refs.qvLink.hidden = true;
      }
    }

    dialog.showModal();
  }

  /**
   * Closes the quick-view dialog.
   */
  closeQuickView() {
    const dialog = this.refs.quickViewDialog;
    if (dialog instanceof HTMLDialogElement && dialog.open) {
      dialog.close();
    }
  }
}

if (!customElements.get('department-showcase')) {
  customElements.define('department-showcase', DepartmentShowcase);
}
