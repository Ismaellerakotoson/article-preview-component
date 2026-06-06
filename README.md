# Frontend Mentor — Article Preview Component

This is my solution to the [Article Preview Component challenge](https://www.frontendmentor.io/challenges/article-preview-component-dYBN_pYFT) on Frontend Mentor.

## Screenshot

![](images/design.png)

---

## Built with

- Semantic HTML5
- CSS custom properties
- Flexbox
- Mobile-first workflow
- Vanilla JavaScript

---

## What I learned

This challenge taught me several new concepts. Here is a summary of everything I understood and applied.

---

### 1. `position: absolute` to stack two elements without shifting the layout

The problem: when `.share.normal` disappeared and `.share.active` appeared, the card changed height because both elements took up space in the normal flow.

The fix: put both in `position: absolute` with `bottom: 0`, and give the parent a `padding-bottom` to reserve their space. This way both occupy **the same space** without affecting the card's height.

```css
.description {
  position: relative; 
  padding-bottom: 4rem; 
}

.share {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
}
```

> `position: relative` on `.description` is **required** here so that the `position: absolute` elements position themselves relative to it, not to the whole page.

---

### 2. `position: relative` on `.btn` to anchor the desktop tooltip

The desktop tooltip (`.active-desktop`) is a child of `.btn` in the HTML. Since it is `position: absolute`, it needs the closest ancestor with a `position` other than `static` to know what to position itself against.

```css
.btn {
  position: relative; 
}

.active-desktop {
  position: absolute;
  bottom: calc(100% + 0.75rem); 
  right: calc(-1rem);
}
```

Without `position: relative` on `.btn`, the tooltip would position itself against a much higher ancestor (like `main` or `body`) and end up in the wrong place.

---

### 3. CSS-only tooltip arrow with `::after`

The small arrow below the tooltip is created with `::after` and transparent `border` values — no image, no SVG needed.

```css
.active-desktop::after {
  content: '';
  position: absolute;
  top: 100%;
  right: calc(1.5rem);
  border-left: calc(0.6rem) solid transparent;
  border-right: calc(0.6rem) solid transparent;
  border-top: calc(0.6rem) solid var(--color-Very-Dark-Grayish-Blue);
}
```

The trick: by making `border-left` and `border-right` transparent, only `border-top` is visible, which forms a downward-pointing triangle.

---

### 4. `filter: brightness()` to recolor an icon

Instead of having two versions of the icon (one dark, one white), the same SVG is used everywhere and forced to white with `filter: brightness()`.

```css
.share-btn-active {
  filter: brightness(10); 
}
```

- `brightness(1)` = original color
- `brightness(0)` = pure black
- `brightness(10)` = white (overexposed)

---

### 5. Handling two different behaviors based on screen size in JS

The share button does two different things depending on whether the user is on mobile or desktop.

```js
btn.addEventListener("click", () => {
  const isDesktop = window.innerWidth >= 768;
  if (isDesktop) {
    activeDesktop.classList.toggle("show"); // shows the tooltip
  } else {
    mobile.classList.toggle("show");        // shows the mobile bar
    normal.classList.toggle("hidden");      // hides the normal footer
  }
});
```
---

## Project structure

```
/
├── index.html
├── style.css
├── script.js
└── images/
    ├── drawers.jpg
    ├── avatar-michelle.jpg
    ├── icon-share.svg
    ├── icon-facebook.svg
    ├── icon-twitter.svg
    └── icon-pinterest.svg
```

---

## Useful resources

- [MDN — position](https://developer.mozilla.org/en-US/docs/Web/CSS/position)
- [MDN — CSS Logical Properties](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_logical_properties_and_values)
- [MDN — filter: brightness()](https://developer.mozilla.org/en-US/docs/Web/CSS/filter-function/brightness)
- [Frontend Mentor](https://www.frontendmentor.io)

---

## Author

- Frontend Mentor - [@Ismaellerakotoson](https://www.frontendmentor.io/profile/Ismaellerakotoson)
