/* @flow */

import { describe, expect, test, vi } from "vitest";
import { html } from "@krakenjs/jsx-pragmatic";

import { PrerenderedButtons } from "./prerender";

vi.mock("./util", () => ({
  isEagerOrderCreationEnabled: vi.fn(() => false),
}));

vi.mock("../checkout", () => ({
  DEFAULT_POPUP_SIZE: { WIDTH: 500, HEIGHT: 590 },
}));

vi.mock("../../ui", () => ({
  Buttons: () => null,
}));

describe("PrerenderedButtons", () => {
  test("should declare color-scheme only light as the first child of head", () => {
    const prerenderProps = {
      nonce: null,
      onRenderCheckout: vi.fn(),
      props: { buttonSessionID: "test-session" },
    };

    // $FlowFixMe test props are partial
    const element = PrerenderedButtons(prerenderProps);

    // $FlowFixMe ChildType has no render method in the type
    const markup = element.render(html());
    const doc = new DOMParser().parseFromString(markup, "text/html");
    const firstHeadChild = doc.head?.firstElementChild;

    expect(firstHeadChild?.tagName).toBe("META");
    expect(firstHeadChild?.getAttribute("name")).toBe("color-scheme");
    expect(firstHeadChild?.getAttribute("content")).toBe("only light");
  });
});
