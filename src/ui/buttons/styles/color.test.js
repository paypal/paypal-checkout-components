/* @flow */

import { describe, expect, test } from "vitest";

import { BUTTON_COLOR, CLASS } from "../../../constants";

import { buttonColorStyle } from "./color";

const WHITE_SLACK_RULE = `.${CLASS.BUTTON}.${CLASS.COLOR}-${BUTTON_COLOR.WHITE}:not(.${CLASS.BUTTON_REBRAND}) {
        width: calc(100% - 0.5px);
    }`;

describe("white button border slack (LI-212430)", () => {
  test("narrows the bordered white button by 0.5px", () => {
    expect(buttonColorStyle).toContain(WHITE_SLACK_RULE);
  });

  test("does not apply the slack to other colors or the menu button", () => {
    const widthRules = buttonColorStyle.match(/width: calc\(100% - 0\.5px\)/g);
    expect(widthRules).toHaveLength(1);
    expect(WHITE_SLACK_RULE).not.toContain("menu-button");
    expect(WHITE_SLACK_RULE).not.toContain(BUTTON_COLOR.GOLD);
  });
});
