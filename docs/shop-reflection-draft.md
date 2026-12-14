# Shop reflection draft

Products live in Supabase so the shop can use the current price and stock from one shared source instead of a hard-coded React list. The `order_items` table stores `unit_price` so an order keeps the price the shopper saw even if the product price changes later. The order records belong to the signed-in user, and row-level security limits which orders and order items each user can read. The database/API checks confirmed that another user cannot read an order or add items to it. The hardest test for me was **[replace this with the test you personally found hardest]**. I fixed it by **[describe what you actually changed or learned]**.

Personalize the final two sentences before submitting so they describe your own experience.
