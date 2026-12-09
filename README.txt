ApnaMarket Customer PWA — V6 Final Prototype

This consolidated customer-side prototype includes:
- Existing customer shopping screens and Smart Back Navigation
- Premium green/gold app icon (SVG, 192px and 512px)
- Gujarat district / city-taluka / village manual location selector and optional GPS coordinates
- Location saved locally on this device; checkout demo address follows the selected locality
- Working live search suggestions for sample shops and products; Enter opens search results
- Category and shop sorting filters
- Cart persistence on this device and last demo order persistence
- Updated service-worker cache version for clean deployment

Deploy: upload ALL files in this folder to the root of the existing GitHub Pages repository, replacing same-named files, then Commit changes. Open the Pages URL and refresh. If an installed PWA keeps old assets, close it fully; if needed remove the old home-screen install and reinstall from Chrome.

IMPORTANT LIMITATIONS: This is still a frontend PWA prototype, not a production marketplace. Shop/product listings and prices are sample data. Location is a manually selected testing label plus optional GPS coordinates; there is no reverse-geocoding or live location-based vendor filtering. No backend/database, customer accounts/OTP, vendor/admin integration, real payments/refunds, push notifications, verified Borsad vendors, or delivery-provider API is connected. Demo orders are stored only on this device.
