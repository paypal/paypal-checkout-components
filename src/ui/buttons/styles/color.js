/* @flow */

import { FUNDING } from "@paypal/sdk-constants/src";

import { BUTTON_COLOR, CLASS, TEXT_COLOR, ATTRIBUTE } from "../../../constants";

export const buttonColorStyle = `


    .${CLASS.BUTTON}.${CLASS.TEXT_COLOR}-${TEXT_COLOR.BLACK} {
        color: #2C2E2F;
    }

    .${CLASS.BUTTON_REBRAND}.${CLASS.TEXT_COLOR}-${TEXT_COLOR.BLACK} {
        color: #000000;
    }

    .${CLASS.BUTTON}.${CLASS.TEXT_COLOR}-${TEXT_COLOR.WHITE},
    .${CLASS.BUTTON_REBRAND}.${CLASS.TEXT_COLOR}-${TEXT_COLOR.WHITE} {
        color: #fff;
    }

    .${CLASS.REBRAND}.${CLASS.BUTTON}.${CLASS.TEXT_COLOR}-${TEXT_COLOR.BLACK} {
        color: #000000;
    }

    .${CLASS.BUTTON}.${CLASS.TEXT_COLOR}-${TEXT_COLOR.BLACK} .${CLASS.SPINNER} {
        border: 3px solid rgba(100, 100, 100, .2);
        border-top-color: rgba(33, 128, 192, 0.8);
    }

    .${CLASS.BUTTON}.${CLASS.TEXT_COLOR}-${TEXT_COLOR.WHITE} .${CLASS.SPINNER} {
        border: 3px solid rgba(200, 200, 200, 0.2);
        border-top-color: rgba(255, 255, 255, .85);
    }

    .${CLASS.BUTTON_REBRAND}.${CLASS.TEXT_COLOR}-${TEXT_COLOR.BLACK} .${CLASS.SPINNER} {
        border: 2px solid rgba(0, 0, 0, 1);
        border-top-color: transparent;
    }

    .${CLASS.BUTTON_REBRAND}.${CLASS.TEXT_COLOR}-${TEXT_COLOR.WHITE} .${CLASS.SPINNER} {
        border: 2px solid rgba(255, 255, 255, 1);
        border-top-color: transparent;
    }

    .${CLASS.BUTTON}.${CLASS.BUTTON_REBRAND}.${CLASS.COLOR}-${BUTTON_COLOR.BLUE},
    .${CLASS.BUTTON_ROW}.${CLASS.BUTTON_REBRAND}.${CLASS.COLOR}-${BUTTON_COLOR.BLUE} .menu-button {
        background: #60CDFF;
    }

    @media (hover:hover) {
        .${CLASS.BUTTON}.${CLASS.BUTTON_REBRAND}.${CLASS.COLOR}-${BUTTON_COLOR.BLUE}:hover {
            background: #54B4E0;
            overflow: inherit;
        }

        .${CLASS.BUTTON}.${CLASS.BUTTON_REBRAND}[${ATTRIBUTE.FUNDING_SOURCE}=${FUNDING.VENMO}].${CLASS.COLOR}-${BUTTON_COLOR.BLUE}:hover {
            background: #0073E0;
        }
    }

    @media (hover:hover) {
        .${CLASS.BUTTON}.${CLASS.BUTTON_REBRAND}.${CLASS.COLOR}-${BUTTON_COLOR.BLUE}:active {
            background: #3DB5FF;
            overflow: inherit;
        }

        .${CLASS.BUTTON}.${CLASS.BUTTON_REBRAND}[${ATTRIBUTE.FUNDING_SOURCE}=${FUNDING.VENMO}].${CLASS.COLOR}-${BUTTON_COLOR.BLUE}:active {
            background: #0074FF;
        }
    }

    .${CLASS.BUTTON}.${CLASS.BUTTON_REBRAND}.${CLASS.COLOR}-${BUTTON_COLOR.DARKBLUE},
    .${CLASS.BUTTON_ROW}.${CLASS.BUTTON_REBRAND}.${CLASS.COLOR}-${BUTTON_COLOR.DARKBLUE} .menu-button {
        background: #002991;
    }

    @media (hover:hover) {
        .${CLASS.BUTTON}.${CLASS.BUTTON_REBRAND}.${CLASS.COLOR}-${BUTTON_COLOR.DARKBLUE}:hover {
            background: #0038BA;
            overflow: inherit;
        }
    }

    @media (hover:hover) {
        .${CLASS.BUTTON}.${CLASS.BUTTON_REBRAND}.${CLASS.COLOR}-${BUTTON_COLOR.DARKBLUE}:active {
            background: #0057D9;
            overflow: inherit;
        }
    }

    .${CLASS.BUTTON}.${CLASS.BUTTON_REBRAND}.${CLASS.COLOR}-${BUTTON_COLOR.BLACK},
    .${CLASS.BUTTON_ROW}.${CLASS.BUTTON_REBRAND}.${CLASS.COLOR}-${BUTTON_COLOR.BLACK} .menu-button {
        background: #000000;
    }

    @media (hover:hover) {
        .${CLASS.BUTTON}.${CLASS.BUTTON_REBRAND}.${CLASS.COLOR}-${BUTTON_COLOR.BLACK}:hover {
            background: #333333;
            overflow: inherit;
        }
    }

    @media (hover:hover) {
        .${CLASS.BUTTON}.${CLASS.BUTTON_REBRAND}.${CLASS.COLOR}-${BUTTON_COLOR.BLACK}:active {
            background: #696969;
            overflow: inherit;
        }
    }

    .${CLASS.BUTTON}.${CLASS.BUTTON_REBRAND}.${CLASS.COLOR}-${BUTTON_COLOR.WHITE},
    .${CLASS.BUTTON_ROW}.${CLASS.BUTTON_REBRAND}.${CLASS.COLOR}-${BUTTON_COLOR.WHITE} .menu-button {
        background: #FFFFFF;
    }

    @media (hover:hover) {
        .${CLASS.BUTTON}.${CLASS.BUTTON_REBRAND}.${CLASS.COLOR}-${BUTTON_COLOR.WHITE}:hover {
            background: #F2F2F2;
            overflow: inherit;
        }
    }

    @media (hover:hover) {
        .${CLASS.BUTTON}.${CLASS.BUTTON_REBRAND}.${CLASS.COLOR}-${BUTTON_COLOR.WHITE}:active {
            background: #E9E9E9;
            overflow: inherit;
        }
    }

    .${CLASS.BUTTON}.${CLASS.COLOR}-${BUTTON_COLOR.GOLD},
    .${CLASS.BUTTON_ROW}.${CLASS.COLOR}-${BUTTON_COLOR.GOLD} .menu-button {
        background: #ffc439;
    }

    @media (hover:hover) {
        .${CLASS.BUTTON}.${CLASS.COLOR}-${BUTTON_COLOR.GOLD}:hover {
            filter: brightness(0.95);
            overflow: inherit;
        }
    }

    .${CLASS.BUTTON}.${CLASS.COLOR}-${BUTTON_COLOR.GOLD}:focus {
        outline: none;
    }
    .${CLASS.BUTTON}.${CLASS.COLOR}-${BUTTON_COLOR.GOLD}:focus::after {
        content: '';
        position: absolute;
        top: 5px;
        right: 5px;
        bottom: 5px;
        left: 5px;
        border: 0.125rem solid #009cde;
        border-radius: inherit;
        box-shadow: 0 0 0 0.5rem #0000a6;
        pointer-events: none;
    }

    .${CLASS.BUTTON_REBRAND}:focus {
        outline: none;
    }

    .${CLASS.BUTTON_REBRAND}:focus::after {
        content: '';
        position: absolute;
        top: 3px;
        right: 3px;
        bottom: 3px;
        left: 3px;
        border: 0.125rem solid #FFFFFF;
        border-radius: max(0px, calc(var(--btn-radius, 4px) - 3px));
        box-shadow: 0 0 0 0.2rem #0066F5;
        pointer-events: none;
    }

    .${CLASS.BUTTON}.${CLASS.COLOR}-${BUTTON_COLOR.BLUE},
    .${CLASS.BUTTON_ROW}.${CLASS.COLOR}-${BUTTON_COLOR.BLUE} .menu-button {
        background: #0070ba;
    }

    .${CLASS.BUTTON}[${ATTRIBUTE.FUNDING_SOURCE}=${FUNDING.VENMO}].${CLASS.COLOR}-${BUTTON_COLOR.BLUE},
    .${CLASS.BUTTON}.${CLASS.BUTTON_REBRAND}[${ATTRIBUTE.FUNDING_SOURCE}=${FUNDING.VENMO}].${CLASS.COLOR}-${BUTTON_COLOR.BLUE} {
        background: #008CFF;
    }

    /* For APM funding sources, default button color to be defined by payment scheme branding guidelines */
    .${CLASS.BUTTON}[${ATTRIBUTE.FUNDING_SOURCE}=${FUNDING.BLIK}].${CLASS.COLOR}-${BUTTON_COLOR.DEFAULT} {
        background: #2C2E2F;
    }

    .${CLASS.BUTTON}.${CLASS.BUTTON_REBRAND}[${ATTRIBUTE.FUNDING_SOURCE}=${FUNDING.BLIK}].${CLASS.COLOR}-${BUTTON_COLOR.DEFAULT},
    .${CLASS.BUTTON}.${CLASS.BUTTON_REBRAND}[${ATTRIBUTE.FUNDING_SOURCE}=${FUNDING.BOLETO}].${CLASS.COLOR}-${BUTTON_COLOR.DEFAULT},
    .${CLASS.BUTTON}.${CLASS.BUTTON_REBRAND}[${ATTRIBUTE.FUNDING_SOURCE}=${FUNDING.IDEAL}].${CLASS.COLOR}-${BUTTON_COLOR.DEFAULT} {
        background: #000000;
    }

    .${CLASS.BUTTON}[${ATTRIBUTE.FUNDING_SOURCE}=${FUNDING.BANCONTACT}].${CLASS.COLOR}-${BUTTON_COLOR.DEFAULT} {
        background: linear-gradient(to right, #1E3764, #005AB9);
    }

    .${CLASS.BUTTON}[${ATTRIBUTE.FUNDING_SOURCE}=${FUNDING.PAIDY}].${CLASS.COLOR}-${BUTTON_COLOR.DEFAULT} {
        background: linear-gradient(to right, #FF009C, #A6009C);
    }

    .${CLASS.BUTTON}[${ATTRIBUTE.FUNDING_SOURCE}=${FUNDING.BOLETO}].${CLASS.COLOR}-${BUTTON_COLOR.DEFAULT} {
        background: #2C2E2F;
    }

    .${CLASS.BUTTON}[${ATTRIBUTE.FUNDING_SOURCE}=${FUNDING.BOLETOBANCARIO}].${CLASS.COLOR}-${BUTTON_COLOR.DEFAULT} {
        background: #2C2E2F;
    }

    .${CLASS.BUTTON}[${ATTRIBUTE.FUNDING_SOURCE}=${FUNDING.EPS}].${CLASS.COLOR}-${BUTTON_COLOR.DEFAULT} {
        background: #C8036F;
    }

    .${CLASS.BUTTON}[${ATTRIBUTE.FUNDING_SOURCE}=${FUNDING.GIROPAY}].${CLASS.COLOR}-${BUTTON_COLOR.DEFAULT} {
        background: #003A7D;
    }

    .${CLASS.BUTTON}[${ATTRIBUTE.FUNDING_SOURCE}=${FUNDING.IDEAL}].${CLASS.COLOR}-${BUTTON_COLOR.DEFAULT} {
        background: #2C2E2F;
    }

    .${CLASS.BUTTON}[${ATTRIBUTE.FUNDING_SOURCE}=${FUNDING.MERCADOPAGO}].${CLASS.COLOR}-${BUTTON_COLOR.DEFAULT} {
        background: #1D2647;
    }

    .${CLASS.BUTTON}[${ATTRIBUTE.FUNDING_SOURCE}=${FUNDING.MULTIBANCO}].${CLASS.COLOR}-${BUTTON_COLOR.DEFAULT} {
        background: #1866AB;
    }

    .${CLASS.BUTTON}[${ATTRIBUTE.FUNDING_SOURCE}=${FUNDING.MYBANK}].${CLASS.COLOR}-${BUTTON_COLOR.DEFAULT} {
        background: #1A4B67;
    }

    .${CLASS.BUTTON}[${ATTRIBUTE.FUNDING_SOURCE}=${FUNDING.OXXO}].${CLASS.COLOR}-${BUTTON_COLOR.DEFAULT} {
        background: #D8232A;
    }

    .${CLASS.BUTTON}[${ATTRIBUTE.FUNDING_SOURCE}=${FUNDING.P24}].${CLASS.COLOR}-${BUTTON_COLOR.DEFAULT} {
        background: #D03238;
    }

    .${CLASS.BUTTON}[${ATTRIBUTE.FUNDING_SOURCE}=${FUNDING.SOFORT}].${CLASS.COLOR}-${BUTTON_COLOR.DEFAULT} {
        background: #393A41;
    }

    .${CLASS.BUTTON}[${ATTRIBUTE.FUNDING_SOURCE}=${FUNDING.TRUSTLY}].${CLASS.COLOR}-${BUTTON_COLOR.DEFAULT} {
        background: #003140;
    }


    .${CLASS.BUTTON}[${ATTRIBUTE.FUNDING_SOURCE}=${FUNDING.WECHATPAY}].${CLASS.COLOR}-${BUTTON_COLOR.DEFAULT} {
        background: #4D4D4D;
    }

    .${CLASS.BUTTON}[${ATTRIBUTE.FUNDING_SOURCE}=${FUNDING.PAYU}].${CLASS.COLOR}-${BUTTON_COLOR.DEFAULT} {
        background: #002124;
    }

    .${CLASS.BUTTON}[${ATTRIBUTE.FUNDING_SOURCE}=${FUNDING.SATISPAY}].${CLASS.COLOR}-${BUTTON_COLOR.DEFAULT} {
        background: #E62601;
    }

    .${CLASS.BUTTON}[${ATTRIBUTE.FUNDING_SOURCE}=${FUNDING.ITAU}].${CLASS.COLOR}-${BUTTON_COLOR.DEFAULT} {
        background: #003087;
    }

    .${CLASS.BUTTON}[${ATTRIBUTE.FUNDING_SOURCE}=${FUNDING.SEPA}].${CLASS.COLOR}-${BUTTON_COLOR.DEFAULT} {
        background: #eee;
    }

    /* APM button hover actions */
    .${CLASS.BUTTON}[${ATTRIBUTE.FUNDING_SOURCE}=${FUNDING.BANCONTACT}].${CLASS.COLOR}-${BUTTON_COLOR.DEFAULT}:hover,
    .${CLASS.BUTTON}[${ATTRIBUTE.FUNDING_SOURCE}=${FUNDING.BLIK}].${CLASS.COLOR}-${BUTTON_COLOR.DEFAULT}:hover,
    .${CLASS.BUTTON}[${ATTRIBUTE.FUNDING_SOURCE}=${FUNDING.BOLETO}].${CLASS.COLOR}-${BUTTON_COLOR.DEFAULT}:hover,
    .${CLASS.BUTTON}[${ATTRIBUTE.FUNDING_SOURCE}=${FUNDING.BOLETOBANCARIO}].${CLASS.COLOR}-${BUTTON_COLOR.DEFAULT}:hover,
    .${CLASS.BUTTON}[${ATTRIBUTE.FUNDING_SOURCE}=${FUNDING.EPS}].${CLASS.COLOR}-${BUTTON_COLOR.DEFAULT}:hover,
    .${CLASS.BUTTON}[${ATTRIBUTE.FUNDING_SOURCE}=${FUNDING.GIROPAY}].${CLASS.COLOR}-${BUTTON_COLOR.DEFAULT}:hover,
    .${CLASS.BUTTON}[${ATTRIBUTE.FUNDING_SOURCE}=${FUNDING.IDEAL}].${CLASS.COLOR}-${BUTTON_COLOR.DEFAULT}:hover,
    .${CLASS.BUTTON}[${ATTRIBUTE.FUNDING_SOURCE}=${FUNDING.MERCADOPAGO}].${CLASS.COLOR}-${BUTTON_COLOR.DEFAULT}:hover,
    .${CLASS.BUTTON}[${ATTRIBUTE.FUNDING_SOURCE}=${FUNDING.MULTIBANCO}].${CLASS.COLOR}-${BUTTON_COLOR.DEFAULT}:hover,
    .${CLASS.BUTTON}[${ATTRIBUTE.FUNDING_SOURCE}=${FUNDING.MYBANK}].${CLASS.COLOR}-${BUTTON_COLOR.DEFAULT}:hover,
    .${CLASS.BUTTON}[${ATTRIBUTE.FUNDING_SOURCE}=${FUNDING.OXXO}].${CLASS.COLOR}-${BUTTON_COLOR.DEFAULT}:hover,
    .${CLASS.BUTTON}[${ATTRIBUTE.FUNDING_SOURCE}=${FUNDING.P24}].${CLASS.COLOR}-${BUTTON_COLOR.DEFAULT}:hover,
    .${CLASS.BUTTON}[${ATTRIBUTE.FUNDING_SOURCE}=${FUNDING.SOFORT}].${CLASS.COLOR}-${BUTTON_COLOR.DEFAULT}:hover,
    .${CLASS.BUTTON}[${ATTRIBUTE.FUNDING_SOURCE}=${FUNDING.TRUSTLY}].${CLASS.COLOR}-${BUTTON_COLOR.DEFAULT}:hover,
    .${CLASS.BUTTON}[${ATTRIBUTE.FUNDING_SOURCE}=${FUNDING.PAYU}].${CLASS.COLOR}-${BUTTON_COLOR.DEFAULT}:hover,
    .${CLASS.BUTTON}[${ATTRIBUTE.FUNDING_SOURCE}=${FUNDING.SATISPAY}].${CLASS.COLOR}-${BUTTON_COLOR.DEFAULT}:hover,
    .${CLASS.BUTTON}[${ATTRIBUTE.FUNDING_SOURCE}=${FUNDING.PAIDY}].${CLASS.COLOR}-${BUTTON_COLOR.DEFAULT}:hover,
    .${CLASS.BUTTON}[${ATTRIBUTE.FUNDING_SOURCE}=${FUNDING.WECHATPAY}].${CLASS.COLOR}-${BUTTON_COLOR.DEFAULT}:hover,
    .${CLASS.BUTTON}[${ATTRIBUTE.FUNDING_SOURCE}=${FUNDING.ITAU}].${CLASS.COLOR}-${BUTTON_COLOR.DEFAULT}:hover {
        filter: brightness(1.2);
        overflow: inherit;
    }

    .${CLASS.BUTTON}[${ATTRIBUTE.FUNDING_SOURCE}=${FUNDING.SEPA}].${CLASS.COLOR}-${BUTTON_COLOR.DEFAULT}:hover {
        filter: brightness(0.95);
        overflow: inherit;
    }

    /* APM button on focus actions (legacy only) */
    .${CLASS.BUTTON}:not(.${CLASS.BUTTON_REBRAND})[${ATTRIBUTE.FUNDING_SOURCE}=${FUNDING.BLIK}].${CLASS.COLOR}-${BUTTON_COLOR.DEFAULT}:focus,
    .${CLASS.BUTTON}:not(.${CLASS.BUTTON_REBRAND})[${ATTRIBUTE.FUNDING_SOURCE}=${FUNDING.BANCONTACT}].${CLASS.COLOR}-${BUTTON_COLOR.DEFAULT}:focus,
    .${CLASS.BUTTON}:not(.${CLASS.BUTTON_REBRAND})[${ATTRIBUTE.FUNDING_SOURCE}=${FUNDING.BOLETO}].${CLASS.COLOR}-${BUTTON_COLOR.DEFAULT}:focus,
    .${CLASS.BUTTON}:not(.${CLASS.BUTTON_REBRAND})[${ATTRIBUTE.FUNDING_SOURCE}=${FUNDING.BOLETOBANCARIO}].${CLASS.COLOR}-${BUTTON_COLOR.DEFAULT}:focus,
    .${CLASS.BUTTON}:not(.${CLASS.BUTTON_REBRAND})[${ATTRIBUTE.FUNDING_SOURCE}=${FUNDING.EPS}].${CLASS.COLOR}-${BUTTON_COLOR.DEFAULT}:focus,
    .${CLASS.BUTTON}:not(.${CLASS.BUTTON_REBRAND})[${ATTRIBUTE.FUNDING_SOURCE}=${FUNDING.GIROPAY}].${CLASS.COLOR}-${BUTTON_COLOR.DEFAULT}:focus,
    .${CLASS.BUTTON}:not(.${CLASS.BUTTON_REBRAND})[${ATTRIBUTE.FUNDING_SOURCE}=${FUNDING.IDEAL}].${CLASS.COLOR}-${BUTTON_COLOR.DEFAULT}:focus,
    .${CLASS.BUTTON}:not(.${CLASS.BUTTON_REBRAND})[${ATTRIBUTE.FUNDING_SOURCE}=${FUNDING.MERCADOPAGO}].${CLASS.COLOR}-${BUTTON_COLOR.DEFAULT}:focus,
    .${CLASS.BUTTON}:not(.${CLASS.BUTTON_REBRAND})[${ATTRIBUTE.FUNDING_SOURCE}=${FUNDING.MULTIBANCO}].${CLASS.COLOR}-${BUTTON_COLOR.DEFAULT}:focus,
    .${CLASS.BUTTON}:not(.${CLASS.BUTTON_REBRAND})[${ATTRIBUTE.FUNDING_SOURCE}=${FUNDING.MYBANK}].${CLASS.COLOR}-${BUTTON_COLOR.DEFAULT}:focus,
    .${CLASS.BUTTON}:not(.${CLASS.BUTTON_REBRAND})[${ATTRIBUTE.FUNDING_SOURCE}=${FUNDING.OXXO}].${CLASS.COLOR}-${BUTTON_COLOR.DEFAULT}:focus,
    .${CLASS.BUTTON}:not(.${CLASS.BUTTON_REBRAND})[${ATTRIBUTE.FUNDING_SOURCE}=${FUNDING.P24}].${CLASS.COLOR}-${BUTTON_COLOR.DEFAULT}:focus,
    .${CLASS.BUTTON}:not(.${CLASS.BUTTON_REBRAND})[${ATTRIBUTE.FUNDING_SOURCE}=${FUNDING.SOFORT}].${CLASS.COLOR}-${BUTTON_COLOR.DEFAULT}:focus,
    .${CLASS.BUTTON}:not(.${CLASS.BUTTON_REBRAND})[${ATTRIBUTE.FUNDING_SOURCE}=${FUNDING.TRUSTLY}].${CLASS.COLOR}-${BUTTON_COLOR.DEFAULT}:focus,
    .${CLASS.BUTTON}:not(.${CLASS.BUTTON_REBRAND})[${ATTRIBUTE.FUNDING_SOURCE}=${FUNDING.PAYU}].${CLASS.COLOR}-${BUTTON_COLOR.DEFAULT}:focus,
    .${CLASS.BUTTON}:not(.${CLASS.BUTTON_REBRAND})[${ATTRIBUTE.FUNDING_SOURCE}=${FUNDING.SATISPAY}].${CLASS.COLOR}-${BUTTON_COLOR.DEFAULT}:focus,
    .${CLASS.BUTTON}:not(.${CLASS.BUTTON_REBRAND})[${ATTRIBUTE.FUNDING_SOURCE}=${FUNDING.PAIDY}].${CLASS.COLOR}-${BUTTON_COLOR.DEFAULT}:focus,
    .${CLASS.BUTTON}:not(.${CLASS.BUTTON_REBRAND})[${ATTRIBUTE.FUNDING_SOURCE}=${FUNDING.WECHATPAY}].${CLASS.COLOR}-${BUTTON_COLOR.DEFAULT}:focus,
    .${CLASS.BUTTON}:not(.${CLASS.BUTTON_REBRAND})[${ATTRIBUTE.FUNDING_SOURCE}=${FUNDING.ITAU}].${CLASS.COLOR}-${BUTTON_COLOR.DEFAULT}:focus,
    .${CLASS.BUTTON}:not(.${CLASS.BUTTON_REBRAND})[${ATTRIBUTE.FUNDING_SOURCE}=${FUNDING.SEPA}].${CLASS.COLOR}-${BUTTON_COLOR.DEFAULT}:focus {
        outline: none;
    }

    /* APM button after focus actions (legacy only) */
    .${CLASS.BUTTON}:not(.${CLASS.BUTTON_REBRAND})[${ATTRIBUTE.FUNDING_SOURCE}=${FUNDING.BLIK}].${CLASS.COLOR}-${BUTTON_COLOR.DEFAULT}:focus::after,
    .${CLASS.BUTTON}:not(.${CLASS.BUTTON_REBRAND})[${ATTRIBUTE.FUNDING_SOURCE}=${FUNDING.BANCONTACT}].${CLASS.COLOR}-${BUTTON_COLOR.DEFAULT}:focus::after,
    .${CLASS.BUTTON}:not(.${CLASS.BUTTON_REBRAND})[${ATTRIBUTE.FUNDING_SOURCE}=${FUNDING.BOLETO}].${CLASS.COLOR}-${BUTTON_COLOR.DEFAULT}:focus::after,
    .${CLASS.BUTTON}:not(.${CLASS.BUTTON_REBRAND})[${ATTRIBUTE.FUNDING_SOURCE}=${FUNDING.BOLETOBANCARIO}].${CLASS.COLOR}-${BUTTON_COLOR.DEFAULT}:focus::after,
    .${CLASS.BUTTON}:not(.${CLASS.BUTTON_REBRAND})[${ATTRIBUTE.FUNDING_SOURCE}=${FUNDING.EPS}].${CLASS.COLOR}-${BUTTON_COLOR.DEFAULT}:focus::after,
    .${CLASS.BUTTON}:not(.${CLASS.BUTTON_REBRAND})[${ATTRIBUTE.FUNDING_SOURCE}=${FUNDING.GIROPAY}].${CLASS.COLOR}-${BUTTON_COLOR.DEFAULT}:focus::after,
    .${CLASS.BUTTON}:not(.${CLASS.BUTTON_REBRAND})[${ATTRIBUTE.FUNDING_SOURCE}=${FUNDING.IDEAL}].${CLASS.COLOR}-${BUTTON_COLOR.DEFAULT}:focus::after,
    .${CLASS.BUTTON}:not(.${CLASS.BUTTON_REBRAND})[${ATTRIBUTE.FUNDING_SOURCE}=${FUNDING.MERCADOPAGO}].${CLASS.COLOR}-${BUTTON_COLOR.DEFAULT}:focus::after,
    .${CLASS.BUTTON}:not(.${CLASS.BUTTON_REBRAND})[${ATTRIBUTE.FUNDING_SOURCE}=${FUNDING.MULTIBANCO}].${CLASS.COLOR}-${BUTTON_COLOR.DEFAULT}:focus::after,
    .${CLASS.BUTTON}:not(.${CLASS.BUTTON_REBRAND})[${ATTRIBUTE.FUNDING_SOURCE}=${FUNDING.MYBANK}].${CLASS.COLOR}-${BUTTON_COLOR.DEFAULT}:focus::after,
    .${CLASS.BUTTON}:not(.${CLASS.BUTTON_REBRAND})[${ATTRIBUTE.FUNDING_SOURCE}=${FUNDING.OXXO}].${CLASS.COLOR}-${BUTTON_COLOR.DEFAULT}:focus::after,
    .${CLASS.BUTTON}:not(.${CLASS.BUTTON_REBRAND})[${ATTRIBUTE.FUNDING_SOURCE}=${FUNDING.P24}].${CLASS.COLOR}-${BUTTON_COLOR.DEFAULT}:focus::after,
    .${CLASS.BUTTON}:not(.${CLASS.BUTTON_REBRAND})[${ATTRIBUTE.FUNDING_SOURCE}=${FUNDING.SOFORT}].${CLASS.COLOR}-${BUTTON_COLOR.DEFAULT}:focus::after,
    .${CLASS.BUTTON}:not(.${CLASS.BUTTON_REBRAND})[${ATTRIBUTE.FUNDING_SOURCE}=${FUNDING.TRUSTLY}].${CLASS.COLOR}-${BUTTON_COLOR.DEFAULT}:focus::after,
    .${CLASS.BUTTON}:not(.${CLASS.BUTTON_REBRAND})[${ATTRIBUTE.FUNDING_SOURCE}=${FUNDING.PAYU}].${CLASS.COLOR}-${BUTTON_COLOR.DEFAULT}:focus::after,
    .${CLASS.BUTTON}:not(.${CLASS.BUTTON_REBRAND})[${ATTRIBUTE.FUNDING_SOURCE}=${FUNDING.SATISPAY}].${CLASS.COLOR}-${BUTTON_COLOR.DEFAULT}:focus::after,
    .${CLASS.BUTTON}:not(.${CLASS.BUTTON_REBRAND})[${ATTRIBUTE.FUNDING_SOURCE}=${FUNDING.PAIDY}].${CLASS.COLOR}-${BUTTON_COLOR.DEFAULT}:focus::after,
    .${CLASS.BUTTON}:not(.${CLASS.BUTTON_REBRAND})[${ATTRIBUTE.FUNDING_SOURCE}=${FUNDING.WECHATPAY}].${CLASS.COLOR}-${BUTTON_COLOR.DEFAULT}:focus::after,
    .${CLASS.BUTTON}:not(.${CLASS.BUTTON_REBRAND})[${ATTRIBUTE.FUNDING_SOURCE}=${FUNDING.ITAU}].${CLASS.COLOR}-${BUTTON_COLOR.DEFAULT}:focus::after,
    .${CLASS.BUTTON}:not(.${CLASS.BUTTON_REBRAND})[${ATTRIBUTE.FUNDING_SOURCE}=${FUNDING.SEPA}].${CLASS.COLOR}-${BUTTON_COLOR.DEFAULT}:focus::after {
        content: '';
        position: absolute;
        top: 5px;
        right: 5px;
        bottom: 5px;
        left: 5px;
        border: 0.125rem solid #009cde;
        border-radius: inherit;
        box-shadow: 0 0 0 0.5rem #0000a6;
        pointer-events: none;
    }

    @media (hover:hover) {
        .${CLASS.BUTTON}.${CLASS.COLOR}-${BUTTON_COLOR.BLUE}:hover {
            filter: brightness(0.95);
            overflow: inherit;
        }
    }

    .${CLASS.BUTTON}.${CLASS.COLOR}-${BUTTON_COLOR.BLUE}:focus {
        outline: none;
    }
    .${CLASS.BUTTON}.${CLASS.COLOR}-${BUTTON_COLOR.BLUE}:focus::after {
        content: '';
        position: absolute;
        top: 5px;
        right: 5px;
        bottom: 5px;
        left: 5px;
        border: 0.125rem solid #0000a6;
        border-radius: inherit;
        box-shadow: 0 0 0 0.5rem #009cde;
        pointer-events: none;
    }

    .${CLASS.BUTTON}.${CLASS.COLOR}-${BUTTON_COLOR.SILVER},
    .${CLASS.BUTTON_ROW}.${CLASS.COLOR}-${BUTTON_COLOR.SILVER} .menu-button {
        background: #eee;
    }

    @media (hover:hover) {
        .${CLASS.BUTTON}.${CLASS.COLOR}-${BUTTON_COLOR.SILVER}:hover {
            filter: brightness(0.95);
            overflow: inherit;
        }
    }

    .${CLASS.BUTTON}.${CLASS.COLOR}-${BUTTON_COLOR.SILVER}:focus {
        outline: none;
    }
    .${CLASS.BUTTON}.${CLASS.COLOR}-${BUTTON_COLOR.SILVER}:focus::after {
        content: '';
        position: absolute;
        top: 5px;
        right: 5px;
        bottom: 5px;
        left: 5px;
        border: 0.125rem solid #009cde;
        border-radius: inherit;
        box-shadow: 0 0 0 0.5rem #0000a6;
        pointer-events: none;
    }

    .${CLASS.BUTTON}.${CLASS.COLOR}-${BUTTON_COLOR.DARKBLUE},
    .${CLASS.BUTTON_ROW}.${CLASS.COLOR}-${BUTTON_COLOR.DARKBLUE} .menu-button {
        background: #003087;
    }

    .${CLASS.BUTTON}.${CLASS.COLOR}-${BUTTON_COLOR.DARKBLUE}:hover {
        filter: brightness(1.2);
        overflow: inherit;
    }

    .${CLASS.BUTTON}.${CLASS.COLOR}-${BUTTON_COLOR.DARKBLUE}:focus {
        outline: none;
    }
    .${CLASS.BUTTON}.${CLASS.COLOR}-${BUTTON_COLOR.DARKBLUE}:focus::after {
        content: '';
        position: absolute;
        top: 5px;
        right: 5px;
        bottom: 5px;
        left: 5px;
        border: 0.125rem solid #009cde;
        border-radius: inherit;
        box-shadow: 0 0 0 0.5rem #0000a6;
        pointer-events: none;
    }



    .${CLASS.BUTTON}.${CLASS.COLOR}-${BUTTON_COLOR.BLACK},
    .${CLASS.BUTTON_ROW}.${CLASS.COLOR}-${BUTTON_COLOR.BLACK} .menu-button {
        background: #2C2E2F;
    }

    .${CLASS.BUTTON}.${CLASS.COLOR}-${BUTTON_COLOR.BLACK}:hover {
        filter: brightness(1.2);
        overflow: inherit;
    }

    .${CLASS.BUTTON}.${CLASS.COLOR}-${BUTTON_COLOR.BLACK}:focus {
        outline: none;
    }
    .${CLASS.BUTTON}.${CLASS.COLOR}-${BUTTON_COLOR.BLACK}:focus::after {
        content: '';
        position: absolute;
        top: 5px;
        right: 5px;
        bottom: 5px;
        left: 5px;
        border: 0.125rem solid #009cde;
        border-radius: inherit;
        box-shadow: 0 0 0 0.5rem #0000a6;
        pointer-events: none;
    }

    .${CLASS.BUTTON}.${CLASS.COLOR}-${BUTTON_COLOR.WHITE},
    .${CLASS.BUTTON_ROW}.${CLASS.COLOR}-${BUTTON_COLOR.WHITE} .menu-button {
        background: #fff;
        border: 1px solid #555;
    }

    /*
     * LI-212430: when the iframe width is not a whole number of device pixels
     * (browser zoom, fluid layouts), the browser lays the button page out up to
     * 1 device px wider than the iframe's painted box, and overflow:hidden cuts
     * off the 1px right border. Leave 0.5px of slack so the border stays inside.
     * Scoped to the bordered (non-rebrand) white button; the menu button and the
     * wallet-menu width rule (higher specificity) are unchanged.
     */
    .${CLASS.BUTTON}.${CLASS.COLOR}-${BUTTON_COLOR.WHITE}:not(.${CLASS.BUTTON_REBRAND}) {
        width: calc(100% - 0.5px);
    }

    @media (hover:hover) {
        .${CLASS.BUTTON}.${CLASS.COLOR}-${BUTTON_COLOR.WHITE}:hover {
            filter: brightness(0.95);
            overflow: inherit;
        }
    }
    

    .${CLASS.BUTTON}.${CLASS.COLOR}-${BUTTON_COLOR.WHITE}:focus {
        outline: none;
    }
    .${CLASS.BUTTON}.${CLASS.COLOR}-${BUTTON_COLOR.WHITE}:focus::after {
        content: '';
        position: absolute;
        top: 5px;
        right: 5px;
        bottom: 5px;
        left: 5px;
        border: 0.125rem solid #009cde;
        border-radius: inherit;
        box-shadow: 0 0 0 0.5rem #0000a6;
        pointer-events: none;
    }


    .${CLASS.BUTTON} .${CLASS.CARD} {
        position: relative;
    }

    .${CLASS.BUTTON} .${CLASS.CARD}::after {
        content: '';
        width: 100%;
        height: 100%;
        position: absolute;
        top: 0;
        left: 0;
    }

    .${CLASS.BUTTON} .${CLASS.CARD}:hover {
        filter: brightness(1.2);
        overflow: inherit;
    }

    .${CLASS.BUTTON} .${CLASS.CARD}:focus {
        outline: none;
    }

    .${CLASS.BUTTON} .${CLASS.CARD}:focus::after {
        box-shadow: 0px 0px 1px 3px #0c67ff inset;
    }
`;
