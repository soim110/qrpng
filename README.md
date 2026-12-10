```markdown
# 📸 qrpng · URL to Image

> Convert any image into a shareable QR code using Cloudinary + client-side compression, entirely in your browser. No backend, no tracking, no compromises.

[![Live Demo](https://img.shields.io/badge/Live_Demo-qrpng-6366F1?style=for-the-badge&logo=github)](https://qrpng.netlify.app/)
[![License: MIT](https://img.shields.io/badge/License-MIT-10B981?style=for-the-badge)](https://opensource.org/licenses/MIT)
[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)]()
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)]()
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)]()

## 🌐 Live Application
You can use the app right now in your browser without downloading anything:
👉 **[https://qrpng.netlify.app/](https://qrpng.netlify.app/)**

## 📖 About The Project

**qrpng** is a lightweight, zero-backend image-to-QR tool. Upload any photo, and it's compressed in your browser, uploaded to Cloudinary, and instantly turned into a decorated, downloadable QR code. Scan the QR from any device to view the full image in a clean fullscreen viewer.

Because all compression and QR generation happen **client-side**, and images are hosted on Cloudinary's secure CDN, there are no servers to maintain, no databases, and absolutely no tracking.

## ✨ Features

- **🖼️ One-Tap Upload:** Pick any image from your device — mobile or desktop.
- **🗜️ Client-Side Compression:** Images are resized (max 1200px) and compressed (80% JPEG quality) before upload, saving bandwidth and storage.
- **☁️ Cloudinary Storage:** Images are securely hosted on Cloudinary's CDN via an unsigned upload preset.
- **🎨 Decorated QR Codes:** Every generated QR is branded with a custom header and footer — ready to download or share.
- **📱 3-Step Clean UI:** A smooth, mobile-first flow split into **Upload**, **Preview**, and **QR Result** screens.
- **🖥️ Responsive Design:** Mobile shows inline download/share buttons; desktop shows sleek circular side-icon controls.
- **🔄 Fullscreen Viewer:** Scanned QRs open the image in a distraction-free black fullscreen view (tap for native fullscreen).
- **💾 Offline Fallback:** A local `localStorage` cache maps image IDs to URLs in case Cloudinary is unreachable.
- **🛡️ Zero Dependencies (build):** Built entirely with vanilla HTML, CSS, and JavaScript. No React, no jQuery, no build steps.

## 🚀 How to Use

1. **Upload:** Go to the live link and click **Upload Image**. Select a photo from your device.
2. **Preview:** The image is compressed and shown for confirmation. Click **Upload & Generate QR**.
3. **Generate:** Your image uploads to Cloudinary, and a decorated QR code appears.
4. **Share:** Download the QR as PNG or share it via your device's native share sheet.
5. **Scan:** Anyone who scans the QR lands on the live site and sees the image fullscreen.

## 🛠️ Tech Stack

- **Frontend:** HTML5, CSS3 (Custom properties, gradients & media queries), Vanilla JavaScript (ES6+, async/await)
- **Compression:** HTML5 `<canvas>` API (`toBlob`)
- **QR Generation:** [qrcodejs](https://cdn.jsdelivr.net/npm/qrcodejs@1.0.0/qrcode.min.js)
- **Image Hosting:** [Cloudinary](https://cloudinary.com/) (unsigned upload preset)
- **Icons:** Font Awesome 6
- **Fonts:** Google Fonts (Inter)
- **Hosting:** [Netlify](https://www.netlify.com/)

## ⚙️ Configuration

To run your own instance, open `function.js` and update the config block:

```js
const CLOUD_NAME    = "vvtotahe";   // Your Cloudinary cloud name
const UPLOAD_PRESET = "qrcode";     // Your unsigned upload preset
const BASE_URL      = window.location.origin;
```

Then create a free account at [cloudinary.com](https://cloudinary.com/), make an **unsigned** upload preset, and paste your Cloud Name in.

> ⚠️ **Security note:** This project uses an **unsigned** upload preset, meaning anyone can upload to your Cloudinary account. For production, add upload restrictions (file size, format, moderation) or switch to signed uploads via a small serverless function.

## 📁 Project Structure

```
qrpng/
├── index.html      # Three-step flow + fullscreen viewer
├── style.css       # Styling, responsive breakpoints, animations
└── function.js     # Upload, compression, QR generation, view logic
```

## 🖥️ Local Development

No build step required — it's a static site.

```bash
git clone https://github.com/soim110/qrpng.git
cd qrpng
npx serve .
# or
python3 -m http.server 8000
```

Then open `http://localhost:8000`.

## 🔒 Privacy

- Images are uploaded **directly from your browser** to Cloudinary.
- No accounts, no tracking, no server-side database.
- A local `localStorage` map (`qr_image_map`) stores image ID → URL for offline fallback only — it never leaves your browser.

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!
Feel free to check the [issues page](https://github.com/soim110/qrpng/issues).

## 📝 License

This project is licensed under the **MIT License**. See the `LICENSE` file for more details.

---
*Built with ❤️ by [soim110](https://github.com/soim110)*
```
