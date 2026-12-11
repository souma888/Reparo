// @vitest-environment jsdom
import { it, expect, vi, afterEach } from "vitest";
import { render, screen, fireEvent, cleanup } from "@testing-library/react";
import { Workspace } from "./components/Workspace";
import type { Workshop } from "./workshop";
const workshop = {
  data: { version: 1, cases: [], devices: [] },
  error: "",
} as unknown as Workshop;
afterEach(() => {
  cleanup();
  history.replaceState(null, "", "/");
  vi.unstubAllGlobals();
});
it("opens a shareable workspace view, supports arrow keys and follows browser history", () => {
  vi.stubGlobal("matchMedia", () => ({
    matches: true,
    addListener: () => {},
    removeListener: () => {},
    addEventListener: () => {},
    removeEventListener: () => {},
  }));
  history.replaceState(null, "", "/app?view=tools");
  render(<Workspace workshop={workshop} onStart={vi.fn()} />);
  expect(
    screen.getByRole("tab", { name: "Tools" }).getAttribute("aria-selected"),
  ).toBe("true");
  fireEvent.click(screen.getByRole("tab", { name: /My appliances/ }));
  expect(location.search).toBe("?view=appliances");
  expect(
    screen
      .getByRole("tab", { name: /My appliances/ })
      .getAttribute("aria-selected"),
  ).toBe("true");
  fireEvent.keyDown(screen.getByRole("tab", { name: /My appliances/ }), {
    key: "ArrowRight",
  });
  expect(location.search).toBe("?view=history");
  expect(document.activeElement).toBe(
    screen.getByRole("tab", { name: /Case history/ }),
  );
  fireEvent.keyDown(document.activeElement!, { key: "ArrowDown" });
  expect(location.search).toBe("?view=library");
  expect(document.activeElement).toBe(
    screen.getByRole("tab", { name: "Care library" }),
  );
  history.replaceState(null, "", "/app?view=overview");
  fireEvent(window, new PopStateEvent("popstate"));
  expect(
    screen.getByRole("tab", { name: "Overview" }).getAttribute("aria-selected"),
  ).toBe("true");
});
