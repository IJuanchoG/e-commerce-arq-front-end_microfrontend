import mitt from 'mitt'

/**
 * Shared event bus for cross-MFE communication.
 * Catalog emits 'cart:add' → Shell routes it to the cart store.
 */
export const eventBus = mitt()
