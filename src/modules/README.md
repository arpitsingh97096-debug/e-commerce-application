# Domain modules

Keep business rules close to the domain that owns them. Each module may grow into folders for its model/types, server-side services, validation, and UI.

- `catalog`: product discovery, categories, and inventory reads
- `cart`: selected products and quantities
- `checkout`: address collection and order creation
- `orders`: order lifecycle and customer order history
- `customers`: identity and customer profile
- `payments`: hosted payment sessions and verified provider webhooks

Start with the catalog and cart. Add checkout only after the product and shipping requirements are known. Modules should call shared database infrastructure through server-only code; the browser should never access the database directly.
