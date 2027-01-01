# Infrangible Checkout Cart Pack Upsell Hyvä

Shows in the cart how many pieces complete a pack in stores with a Hyvä theme, like
`infrangible/m2-checkout-cart-pack-upsell` does with Luma.

## How it works

- The hint appears below the product in the cart. A click adds the missing pieces.
- The cart of Hyvä does not define the block `additional.product.info` for additional information on products. This
  module adds it, so the additional information of other modules can appear there, too.
- Hyvä uses the templates of this module instead of the ones of the base module (compatibility module fallback).
- The script is a file without inline code, so the module also works with the CSP version of the theme.
- The styles are plain CSS for Tailwind CSS 3 (Hyvä 1.3) and 4 (Hyvä 1.4 and newer).

## Configuration

The module has no settings of its own, it uses the ones of `infrangible/m2-checkout-cart-pack-upsell`.

## Requirements

- Magento Open Source or Adobe Commerce 2.4.6 or newer
- PHP 8.1 or newer
- Hyvä Theme 1.3.11 or newer
- `infrangible/m2-checkout-cart-pack-upsell` 1.0

## Installation

```bash
composer require infrangible/m2-checkout-cart-pack-upsell-hyva
bin/magento module:enable Infrangible_CheckoutCartPackUpsellHyva
bin/magento setup:upgrade
```

In production mode, also run `bin/magento setup:di:compile` and `bin/magento setup:static-content:deploy`.

Generate the styles of the Hyvä theme again afterwards (`bin/magento hyva:config:generate`, then `npm run build` in the
folder `web/tailwind` of the theme).

## License

Infrangible Checkout Cart Pack Upsell Hyvä is licensed under the MIT License - see the LICENSE file for details.
