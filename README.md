# Rajdhara Masale

Rajdhara Masale uses React for the storefront and admin portal, Express for the API, and MySQL for the catalog, shopkeepers, and orders. The SQL import starts with empty tables.

## Local setup

1. Start **MySQL** in the XAMPP Control Panel. The local database uses port `3306`, and the website opens on port `3000`.
2. In phpMyAdmin, open **Import**, select [database/rajdhara_masale.sql](database/rajdhara_masale.sql), and run the import. The file creates the `rajdhara_masale` database and its tables. If your hosting account has already created a database for you, select it in phpMyAdmin, omit the first two lines of the SQL file during import, and set `DB_NAME` to that database.
3. Keep a single `.env` file in the project root. For a fresh checkout, create it with these keys. Use a MySQL account with `SELECT`, `INSERT`, `UPDATE`, and `DELETE` permissions for the database. Set `ADMIN_SETUP_KEY` to a private random value of at least 16 characters.

   ```dotenv
   DB_HOST=127.0.0.1
   DB_PORT=3306
   DB_NAME=rajdhara_masale
   DB_USER=your_mysql_user
   DB_PASSWORD=your_mysql_password
   ADMIN_SETUP_KEY=your_private_setup_key
   ```

   Generate a setup key in PowerShell with this command.

   ```powershell
   node -p "require('node:crypto').randomBytes(24).toString('hex')"
   ```

4. In the project directory, install dependencies and start the app.

   ```powershell
   npm.cmd install
   npm.cmd run dev
   ```

5. Open [the admin portal](http://localhost:3000/admin). If the database has no admin, select **Create first admin** below the sign-in form. Enter your name, email, a password with at least 12 characters, and the `ADMIN_SETUP_KEY` value from `.env`. After creating the account, sign in with your email and password to open the dashboard.
6. Add a category, then add a product with an image URL and at least one pack size. For weight-based stock, enter kilograms per pack. A 250 g pack uses `0.25` kg. For grocery products tracked as pieces or packets, enter a whole number per pack. Select **Feature on the storefront homepage** to show the product there.
7. Open [the storefront](http://localhost:3000/), add a product to the cart, then sign in or create a customer account with a mobile number and password. Fill in the delivery details and place the order. **Admin → Orders** shows the recipient, optional shop name, delivery address, and each item's product ID. You can update status and tracking or assign a shopkeeper.

To enable WhatsApp links, set `STORE_WHATSAPP_NUMBER` to the business number with its country code and digits only. After changing `.env`, restart the dev server. For production, run `npm run build` followed by `npm start`. Set `COOKIE_SECURE=true` for HTTPS and set `APP_ORIGIN` to the full public origin when running behind a reverse proxy.

## API routes

The storefront components live in `app/components`, reusable UI in `app/ui`, and admin screens in `app/admin`. The frontend entry point is `app/main.tsx` and the production server starts from `app/server.mjs`.

Express registers the API in `app/api/index.ts`. Each endpoint's `route.ts` has named HTTP handlers that read the request, call the database or checkout logic, and send the response. Protected routes share the admin session check in `app/api/admin/index.ts`. Database access, validation, and error responses live in `app/api/lib`. The browser calls the API through `app/api/client.ts`.

| Access | Method | Route |
| --- | --- | --- |
| Storefront | GET | `/api/catalog` |
| Customer entry | GET | `/api/customer/session` |
| Customer entry | POST | `/api/customer/register`, `/api/customer/login`, `/api/customer/logout` |
| Signed-in customer | POST | `/api/orders` |
| Admin entry | GET | `/api/admin/session` |
| Admin entry | POST | `/api/admin/signup`, `/api/admin/login` |
| Signed-in admin | POST | `/api/admin/logout` |
| Signed-in admin | GET | `/api/admin/dashboard`, `/api/admin/catalog-overview`, `/api/admin/orders` |
| Signed-in admin | GET, POST | `/api/admin/categories`, `/api/admin/products`, `/api/admin/shopkeepers` |
| Signed-in admin | PUT, DELETE | `/api/admin/categories/:id`, `/api/admin/products/:id`, `/api/admin/shopkeepers/:id` |
| Signed-in admin | PATCH | `/api/admin/orders/:id` |

Checkout prices and deductions are calculated using the current MySQL catalog. The order, customer delivery details, and inventory updates commit together. Set a WhatsApp number to show the dispatch confirmation link after an order is saved.

## Upgrade an existing checkout database

Select the existing Rajdhara database in phpMyAdmin and import [database/customer_checkout.sql](database/customer_checkout.sql) with a database administrator account. The migration creates the customer and session tables and adds nullable IDs for existing order history. If the app uses a restricted MySQL account, grant it SELECT, INSERT and UPDATE on `customers` and SELECT, INSERT and DELETE on `customer_sessions`.

## Starter shop catalog

In phpMyAdmin, select the database configured as `DB_NAME`, then import [database/starter_catalog.sql](database/starter_catalog.sql). It fills the existing categories and products tables with seven categories and 15 sample products. The file can be imported again and keeps existing rows with matching category names or SKUs.

Open **Admin → Dashboard → Catalog overview**, or open **Categories** and **Products** to edit the imported entries. The storefront shows the categories and products after refresh. The sample prices are in INR and stock starts at zero. Enter your actual prices and quantities before selling. Bundled photos illustrate the product type. Review the [photo credits](app/public/catalog-images/credits.html) and replace any photo that differs from the actual stock.

