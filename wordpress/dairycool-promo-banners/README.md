# Dairy Cool Farm Promo Banners (WordPress plugin)

Lets the team manage the promotional banner section on the homepage (just below the products) from WordPress admin.

## Install (one time)
1. Zip this folder (`dairycool-promo-banners`), so the zip contains `dairycool-promo-banners/dairycool-promo-banners.php`.
2. WordPress admin → **Plugins → Add New → Upload Plugin** → choose the zip → **Install** → **Activate**.
3. A new **Promo Banners** menu appears in the left sidebar.

## Add / edit a banner
1. **Promo Banners → Add New Banner**
2. **Title**: a short description (used as image alt text, not shown on the banner).
3. **Featured Image** (right side): the desktop banner. Recommended size is **1920 × 800 px**.
4. **Banner Settings**:
   - **Link**: where the banner goes when clicked (`/shop`, `#shop`, or a full `https://…` URL). Leave it empty if the banner shouldn't be clickable.
   - **Open in new tab**: optional.
   - **Mobile Image**: optional taller or square version for phones (recommended **1080 × 1080 px**).
5. **Page Attributes → Order**: lower numbers show first.
6. **Publish**.

- **Hide a banner**: switch it to **Draft**. To remove it permanently, move it to Trash.
- **One published banner**: it's shown as a single banner. **Two or more**: they play as an auto-sliding carousel with arrows and dots.
- **No published banners**: the website shows its built-in default banner.
- Changes appear on the website within about **1 minute**.
