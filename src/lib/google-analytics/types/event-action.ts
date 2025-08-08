export enum EventAction {
  SCREEN_VIEW = 'screen_view',

  // unconfirmed
  ADD_TO_CART = 'add_to_cart',
  VIEW_ITEM_LIST = 'view_item_list',
  VIEW_ITEM = 'view_item',
  SEARCH = 'search',
  REMOVE_FROM_CART = 'remove_from_cart',
  VIEW_CART = 'view_cart',
  CART_VIEW_END = 'cart_view_end',
  BEGIN_CHECKOUT = 'begin_checkout',
  CHECKOUT_STEP_1_START = 'checkout_step_1_start',
  CHECKOUT_STEP_2_START = 'checkout_step_2_start',
  CHECKOUT_STEP_3_START = 'checkout_step_3_start',
  CHECKOUT_STEP_1_END = 'checkout_step_1_end',
  ADD_SHIPPING_INFO = 'add_shipping_info',
  CHECKOUT_STEP_2_END = 'checkout_step_2_end',
  ADD_PAYMENT_INFO = 'add_payment_info',
  CHECKOUT_STEP_3_END = 'checkout_step_3_end',
  PURCHASE = 'purchase',
  ERROR_PAYMENT_INFO = 'error_payment_info',
}
