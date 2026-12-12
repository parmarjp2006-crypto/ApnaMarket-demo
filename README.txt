ApnaMarket V8 – Customer App Upgrade

Features:
- Cart is saved on this device after refresh or closing the app.
- Multiple demo orders are saved in My Orders.
- Wishlist: save/unsave products and view them from Profile.
- Empty states for cart, orders and wishlist.
- Existing search, filters, Gujarat location picker and Smart Back Navigation retained.
- V7 launcher icon image files and manifest references are preserved unchanged.

Update steps:
1. Extract this ZIP.
2. Upload/replace all 7 files in the root of your GitHub Pages repository:
   index.html, sw.js, manifest.webmanifest, icon.svg, icon-192.png, icon-512.png, README.txt
3. Keep the same filenames and paths.
4. Open the live website in Chrome and refresh. If the installed PWA still shows old content,
   close it fully and reopen after GitHub Pages finishes updating.

Important:
This is still a front-end demo/PWA. Cart, wishlist and order history are stored only in this
browser/device. Orders are demo records. No real backend, shop order dispatch, payment gateway,
or delivery provider is connected.
