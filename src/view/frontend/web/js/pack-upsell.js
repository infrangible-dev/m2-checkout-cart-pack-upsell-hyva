/**
 * @author      Andreas Knollmann
 * @copyright   Copyright (c) 2014-2026 Softwareentwicklung Andreas Knollmann
 * @license     http://www.opensource.org/licenses/mit-license.php MIT
 */
/**
 * Sends the new quantity of the cart after a click on the hint.
 */
document.addEventListener('click', function (event) {
    'use strict';

    const button = event.target instanceof Element ? event.target.closest('[data-cart-pack-upsell]') : null;

    if (button) {
        window.hyva.postForm(JSON.parse(button.dataset.cartPackUpsell));
    }
});
