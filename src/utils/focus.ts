export function removeKeepingFocus(remove: () => void) {
  const heading = document.activeElement
    ?.closest("section")
    ?.querySelector("h2");
  remove();

  requestAnimationFrame(() => {
    const focused = document.activeElement;
    if (
      heading &&
      (!focused || focused === document.body || focused.matches(":disabled"))
    ) {
      heading.tabIndex = -1;
      heading.focus({ preventScroll: true });
    }
  });
}
