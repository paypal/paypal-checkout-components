/* @flow */

import { BUTTON_COLOR } from '../../../constants';

import { CLASS } from './class';

export const buttonColorStyle = `

    .${ CLASS.BUTTON }.${ CLASS.COLOR }-${ BUTTON_COLOR.GOLD } {
        background: #ffc439;
        color: #111;
    }

    .${ CLASS.BUTTON }.${ CLASS.COLOR }-${ BUTTON_COLOR.BLUE } {
        background: #009cde;
        color: #fff;
    }

    .${ CLASS.BUTTON }.${ CLASS.COLOR }-${ BUTTON_COLOR.SILVER } {
        background: #eee;
        color: #111;
    }

    .${ CLASS.BUTTON }.${ CLASS.COLOR }-${ BUTTON_COLOR.BLACK } {
        background: #2C2E2F;
        color: #fff;
    }

    .${ CLASS.BUTTON }.${ CLASS.COLOR }-${ BUTTON_COLOR.DARKBLUE } {
        background: #003087;
        color: #fff;
    }

    .${ CLASS.BUTTON }.${ CLASS.COLOR }-${ BUTTON_COLOR.TRANSPARENT } {
        background: transparent;
        color: #111;
    }

    .${ CLASS.BUTTON }.${ CLASS.COLOR }-${ BUTTON_COLOR.WHITE } {
        background: #fff;
        color: #2C2E2F;
        border: 1px solid #2C2E2F;
    }

    /*
     * LI-212430: when the iframe width is not a whole number of device pixels
     * (browser zoom, fluid layouts), the browser lays the button page out up to
     * 1 device px wider than the iframe's painted box, and overflow:hidden cuts
     * off the 1px right border. Leave 0.5px of slack so the border stays inside.
     * The side-by-side (horizontal, multiple) widths use higher specificity and
     * are unchanged.
     */
    .${ CLASS.BUTTON }.${ CLASS.COLOR }-${ BUTTON_COLOR.WHITE }:not(.${ CLASS.CARD }) {
        width: calc(100% - 0.5px);
    }
`;
