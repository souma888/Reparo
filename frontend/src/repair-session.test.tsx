// @vitest-environment jsdom
import { it, expect, vi, afterEach } from "vitest";
import { render, screen, fireEvent, cleanup } from "@testing-library/react";
import App from "./App";
afterEach(() => {
  cleanup();
  history.replaceState(null, "", "/");
  vi.unstubAllGlobals();
});
it("keeps the description in an inline repair session through manual confirmation, safety and results", async () => {
  vi.stubGlobal("matchMedia", () => ({
    matches: true,
    addListener() {},
    removeListener() {},
    addEventListener() {},
    removeEventListener() {},
  }));
  const fetchMock = vi.fn();
  vi.stubGlobal("fetch", fetchMock);
  history.replaceState(null, "", "/scan");
  render(<App />);
  fireEvent.change(
    await screen.findByRole("textbox", { name: /What is happening/ }),
    { target: { value: "A container is blocking the refrigerator door." } },
  );
  fireEvent.click(
    screen.getByRole("button", { name: "Continue with details" }),
  );
  const session = await screen.findByRole("region", {
    name: "Current repair session",
  });
  expect(session.querySelector("dialog")).toBeNull();
  fireEvent.click(
    screen.getByRole("radio", { name: "Refrigerator" }),
  );
  fireEvent.click(
    screen.getByRole("button", { name: "Continue" }),
  );
  fireEvent.click(
    screen.getByRole("radio", { name: "No, none of these are present" }),
  );
  fireEvent.click(
    screen.getByRole("button", { name: "Continue" }),
  );
  expect(
    (
      screen.getByRole("textbox", {
        name: "What have you noticed?",
      }) as HTMLTextAreaElement
    ).value,
  ).toBe("A container is blocking the refrigerator door.");
  fireEvent.click(
    screen.getByRole("radio", { name: "Door will not seal" }),
  );
  fireEvent.click(screen.getByRole("radio", { name: /Basic guide/ }));
  fireEvent.click(screen.getByRole("button", { name: "View basic guidance" }));
  expect(
    await screen.findByRole("heading", { name: "A safe place to start." }),
  ).toBeTruthy();
  expect(
    screen.getByRole("region", { name: "Current repair session" }),
  ).toBeTruthy();
  expect(fetchMock).not.toHaveBeenCalled();
});
