# Shop acceptance test results

The database/API checks below were run against the local Supabase project on 2026-12-14. Temporary test users were deleted after the checks. The browser-only steps still need to be performed in the app before submission.

| Test | Result | Evidence / remaining step |
| --- | --- | --- |
| T1 | API verified | Changed a product price, confirmed the public products query returned the change, then restored it. Manually refresh `/menu` in the browser to complete the visual check. |
| T2 | Manual check needed | Add the same product twice and confirm one row has quantity 2 and Navbar count 2. |
| T3 | Manual check needed | Add three different products and compare cart line totals and total with a calculator. |
| T4 | Manual check needed | Try +, −, and decrementing quantity 1 to verify removal and recalculated totals. |
| T5 | Manual check needed | Remove all products and verify the empty-cart message and unavailable checkout action. |
| T6 | Manual check needed | Sign out, visit `/checkout`, and verify redirect to `/login`. |
| T7 | Manual check needed | Submit an empty phone and invalid email separately; verify specific errors and no order is created. |
| T8 | API verified | An authenticated local test user inserted one order with split name/address fields and three order items; test users and their orders were cleaned up. Complete the checkout UI walkthrough in the browser. |
| T9 | API verified | Read the saved order and its nested order items again from the database. Refresh the confirmation page in the browser to complete the visual check. |
| T10 | RLS verified | A second authenticated user could not read the first user's order, and could not insert items into it. |
| T11 | API verified | Changed a product price after creating an order and confirmed the saved `unit_price` remained unchanged; restored the product price. |

Build and lint pass. The local products table contains nine seeded products, and the required orders/order_items ownership policies are enabled.
