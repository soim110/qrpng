# Image to QR

<div align="center">

[![Live Demo](https://img.shields.io/badge/Open_Live_Demo-6366F1?style=for-the-badge&logo=netlify&logoColor=white)](https://qrpng.netlify.app/)
[![License](https://img.shields.io/badge/License-MIT-10B981?style=for-the-badge)](LICENSE)
[![Vanilla JS](https://img.shields.io/badge/Vanilla-JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/docs/Web/JavaScript)

**Turn an image into a beautiful, shareable QR code in seconds.**

Upload an image, preview it, and receive a branded QR code that opens the full-size image in a clean fullscreen viewer.

[Launch App](https://qrpng.netlify.app/) · [Report a Bug](https://github.com/soim110/qrpng/issues) · [Request a Feature](https://github.com/soim110/qrpng/issues)

</div>

---

## How It Works

```text
Choose an image  ──►  Preview  ──►  Upload to Cloudinary  ──►  Share the QR
```

1. Select an image from your device.
2. The app compresses it to a maximum dimension of 1200 px.
3. The compressed image is uploaded to Cloudinary.
4. A decorated QR code links directly to the uploaded image.
5. Anyone who scans it sees the image in fullscreen view.

## Features

- **Simple three-step flow** - Upload, preview, and generate.
- **Browser-side compression** - Uses the Canvas API to resize and optimize images before upload.
- **Branded QR output** - Adds the SOIM_AS header, border, and scan prompt around the QR code.
- **Download and share** - Save the generated PNG or use the native share menu when available.
- **Responsive controls** - Mobile uses action buttons, while desktop uses side controls.
- **Fullscreen image viewer** - Scanned links open a distraction-free image view with tap-to-fullscreen support.
- **Local fallback mapping** - Keeps a browser-side image ID map for resolving recent uploads.
- **No build step** - Pure HTML, CSS, and JavaScript.

## Technology

| Area | Technology |
| --- | --- |
| Interface | HTML5 and CSS3 |
| Application logic | Vanilla JavaScript |
| QR generation | [QRCode.js](https://github.com/davidshimjs/qrcodejs) |
| Image compression | HTML Canvas API |
| Image hosting | [Cloudinary](https://cloudinary.com/) |
| Icons | [Font Awesome](https://fontawesome.com/) |
| Hosting | [Netlify](https://www.netlify.com/) |

## Run Locally

No package installation or build process is required.

### Option 1: Node.js

```bash
git clone https://github.com/soim110/qrpng.git
cd qrpng
npx serve .
```

### Option 2: Python

```bash
git clone https://github.com/soim110/qrpng.git
cd qrpng
python -m http.server 8000
```

Open `http://localhost:8000` in your browser.

## Configuration

The Cloudinary settings are located near the top of `function.js`:

```javascript
const CLOUD_NAME = "vvtotahe";
const UPLOAD_PRESET = "qrcode";
const BASE_URL = window.location.origin;
```

To use your own Cloudinary account:

1. Create a Cloudinary account.
2. Create an unsigned upload preset.
3. Replace `CLOUD_NAME` and `UPLOAD_PRESET` in `function.js`.
4. Deploy or run the static site again.

> [!WARNING]
> Unsigned presets allow browser uploads to the configured Cloudinary account. For a public deployment, configure upload restrictions such as allowed formats and maximum file size, or use signed uploads through a server-side service.

## Project Structure

```text
qrpng/
├── index.html      # App screens and fullscreen viewer
├── style.css       # Layout, responsive design, and animations
├── function.js     # Compression, upload, QR, share, and view logic
├── README.md       # Project documentation
└── LICENSE         # MIT license
```

## Privacy and Storage

- Images are sent from the browser directly to Cloudinary.
- Uploaded images are public unless Cloudinary delivery access is restricted.
- The app stores a local `qr_image_map` object in `localStorage` for browser-side fallback resolution.
- There is no application database or account system.

## Contributing

Contributions are welcome.

1. Fork the repository.
2. Create a feature branch.
3. Make your changes.
4. Open a pull request.

Please keep changes focused and preserve the project's dependency-free, static-site approach.

## License

Distributed under the MIT License. See [LICENSE](LICENSE) for details.

---

<div align="center">
Created by <a href="https://github.com/soim110">SOIM_AS</a>
</div>
