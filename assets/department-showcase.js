import { Component } from '@theme/component';

/**
 * Interactive department showcase controller for category filtering
 * and native <dialog> quick-view inspection.
 */
class DepartmentShowcase extends Component {
  /** @type {AbortController | null} */
  #abortController = null;

  /** @type {HTMLElement | null} */
  #lastTrigger = null;

  connectedCallback() {
    super.connectedCallback();
    this.#abortController?.abort();
    this.#abortController = new AbortController();

    const { signal } = this.#abortController;
    const dialog = this.refs.quickViewDialog;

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

    const selectedCategory = button.dataset.category || 'all';
    const filterButtons = this.refs['filterButton[]'] || [];
    const cards = this.refs['productCard[]'] || [];

    for (const btn of filterButtons) {
      if (!(btn instanceof HTMLButtonElement)) continue;
      const isSelected = btn === button;
      btn.setAttribute('aria-pressed', String(isSelected));
      btn.classList.toggle('is-active', isSelected);
    }

    let visibleCount = 0;
    for (const card of cards) {
      if (!(card instanceof HTMLElement)) continue;
      const cardCategory = card.dataset.category || '';
      const matches = selectedCategory === 'all' || cardCategory === selectedCategory;
      card.hidden = !matches;
      if (matches) visibleCount += 1;
    }

    const status = this.refs.filterStatus;
    if (status instanceof HTMLElement) {
      const template = status.dataset.countTemplate || '{{ count }} items';
      status.textContent = template.replace('{{ count }}', String(visibleCount));
    }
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
