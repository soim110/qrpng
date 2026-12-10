(function() {
  // --------------------------------------------------------------
  // CONFIGURATION
  // --------------------------------------------------------------
  const CLOUD_NAME = "vvtotahe";
  const UPLOAD_PRESET = "qrcode";
  const BASE_URL = window.location.origin;

  // DOM Elements
  const pageStep1 = document.getElementById('pageStep1');
  const pageStep2 = document.getElementById('pageStep2');
  const pageStep3 = document.getElementById('pageStep3');
  const viewContainer = document.getElementById('viewContainer');
  
  const uploadBtn = document.getElementById('uploadBtn');
  const fileInput = document.getElementById('fileInput');
  
  const previewImage = document.getElementById('previewImage');
  const statusMsgPreview = document.getElementById('statusMsgPreview');
  const confirmUploadBtn = document.getElementById('confirmUploadBtn');
  
  const qrcodeDiv = document.getElementById('qrcode');
  const statusMsgQr = document.getElementById('statusMsgQr');
  
  // Mobile buttons (original)
  const downloadQrBtn = document.getElementById('downloadQrBtn');
  const shareQrBtn = document.getElementById('shareQrBtn');

  // Desktop side icon buttons
  const downloadQrBtnDesktop = document.getElementById('downloadQrBtnDesktop');
  const shareQrBtnDesktop = document.getElementById('shareQrBtnDesktop');

  // State
  let selectedFile = null;
  let currentImageId = null;
  let qrInstance = null;
  const STORAGE_KEY = 'qr_image_map';

  // --------------------------------------------------------------
  // NAVIGATION
  // --------------------------------------------------------------
  window.goToStep = function(step) {
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    document.getElementById(`pageStep${step}`).classList.add('active');
    // Ensure responsive layout updates when switching to step 3
    if (step === 3) setTimeout(updateQrSideIconsVisibility, 50);
  };

  // --------------------------------------------------------------
  // LOCAL STORAGE HELPERS
  // --------------------------------------------------------------
  function saveMapping(id, url) {
    try {
      const map = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
      map[id] = url;
      localStorage.setItem(STORAGE_KEY, JSON.stringify(map));
    } catch (e) {}
  }

  function getMapping(id) {
    try {
      const map = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
      return map[id] || null;
    } catch (e) { return null; }
  }

  // --------------------------------------------------------------
  // IMAGE COMPRESSION
  // --------------------------------------------------------------
  function compressImage(file, maxSize = 1200, quality = 0.8) {
    return new Promise((resolve, reject) => {
      const img = new Image();
      const url = URL.createObjectURL(file);
      img.onload = () => {
        URL.revokeObjectURL(url);
        let { width, height } = img;
        if (width > maxSize || height > maxSize) {
          if (width > height) {
            height = Math.round((height * maxSize) / width);
            width = maxSize;
          } else {
            width = Math.round((width * maxSize) / height);
            height = maxSize;
          }
        }
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, width, height);
        canvas.toBlob((blob) => blob ? resolve(blob) : reject(new Error('Compression failed')), 'image/jpeg', quality);
      };
      img.onerror = () => { URL.revokeObjectURL(url); reject(new Error('Image load failed')); };
      img.src = url;
    });
  }

  // --------------------------------------------------------------
  // CLOUDINARY UPLOAD
  // --------------------------------------------------------------
  async function uploadToCloudinary(blob) {
    const formData = new FormData();
    formData.append('file', blob, 'photo.jpg');
    formData.append('upload_preset', UPLOAD_PRESET);
    const res = await fetch(`https://api.cloudinary.com/v1_1/${CLOUD_NAME}/image/upload`, {
      method: 'POST',
      body: formData
    });
    if (!res.ok) throw new Error(`Upload failed: ${await res.text()}`);
    return res.json();
  }

  // --------------------------------------------------------------
  // QR CODE GENERATION & DECORATION
  // --------------------------------------------------------------
  function generateQrCode(imageId) {
    qrcodeDiv.innerHTML = '';
    if (qrInstance) { qrInstance.clear(); qrInstance = null; }
    
    const viewUrl = `${BASE_URL}/?v=${imageId}`;
    
    // Render base QR code into the hidden div
    qrInstance = new QRCode(qrcodeDiv, {
      text: viewUrl,
      width: 220,
      height: 220,
      colorDark: "#0F172A",
      colorLight: "#ffffff",
      correctLevel: QRCode.CorrectLevel.H,
    });
    
    // After a brief moment, the QR canvas is drawn. We can now build the final image.
    setTimeout(() => {
      const qrCanvas = qrcodeDiv.querySelector('canvas');
      if (!qrCanvas) return;

      // Create a new canvas for the decorated layout
      const finalCanvas = document.createElement('canvas');
      const ctx = finalCanvas.getContext('2d');

      // Dimensions
      const padding = 30;
      const headerHeight = 60;
      const footerHeight = 50;
      const qrSize = 260; 
      
      finalCanvas.width = qrSize + (padding * 2);
      finalCanvas.height = qrSize + headerHeight + footerHeight + (padding * 2);

      // Background
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, finalCanvas.width, finalCanvas.height);

      // Decorative Border
      ctx.strokeStyle = "#E2E8F0";
      ctx.lineWidth = 4;
      ctx.strokeRect(10, 10, finalCanvas.width - 20, finalCanvas.height - 20);

      // Header Text
      ctx.fillStyle = "#6366F1";
      ctx.font = "bold 18px 'Inter', sans-serif";
      ctx.textAlign = "center";
      ctx.fillText("Generated by SOIM_AS Project", finalCanvas.width / 2, padding + 25);

      // Draw QR Code (scaled up)
      const qrY = padding + headerHeight - 10;
      ctx.drawImage(qrCanvas, padding + (qrSize - 220) / 2, qrY, 220, 220);

      // Footer Text
      ctx.fillStyle = "#94A3B8";
      ctx.font = "500 14px 'Inter', sans-serif";
      ctx.fillText("Scan to view image", finalCanvas.width / 2, finalCanvas.height - padding + 5);

      // Replace the div contents with the new decorated canvas
      qrcodeDiv.innerHTML = '';
      finalCanvas.style.borderRadius = "12px";
      qrcodeDiv.appendChild(finalCanvas);
      
    }, 100);
  }

  // --------------------------------------------------------------
  // DOWNLOAD & SHARE (shared functions)
  // --------------------------------------------------------------
  function downloadQrCode() {
    const canvas = qrcodeDiv.querySelector('canvas');
    if (!canvas) return;
    const link = document.createElement('a');
    link.download = `SOIM_AS_QR_${currentImageId || 'photo'}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
  }

  async function shareQrCode() {
    if (!currentImageId) return;
    const shareUrl = `${BASE_URL}/?v=${currentImageId}`;
    const canvas = qrcodeDiv.querySelector('canvas');
    try {
      if (navigator.share && canvas) {
        const blob = await new Promise(r => canvas.toBlob(r, 'image/png'));
        const file = new File([blob], 'SOIM_AS_QR.png', { type: 'image/png' });
        await navigator.share({
          title: 'URL to Image',
          text: 'Scan this QR to see my image',
          url: shareUrl,
          files: [file]
        });
      } else {
        await navigator.clipboard.writeText(shareUrl);
        statusMsgQr.textContent = 'Link copied to clipboard!';
        setTimeout(() => statusMsgQr.textContent = 'Scan this to view the image', 2000);
      }
    } catch (e) {
      statusMsgQr.textContent = 'Share failed.';
      setTimeout(() => statusMsgQr.textContent = 'Scan this to view the image', 2000);
    }
  }

  // Attach listeners for mobile buttons (original)
  downloadQrBtn.addEventListener('click', downloadQrCode);
  shareQrBtn.addEventListener('click', shareQrCode);

  // Attach listeners for desktop side icon buttons
  downloadQrBtnDesktop.addEventListener('click', downloadQrCode);
  shareQrBtnDesktop.addEventListener('click', shareQrCode);

  // --------------------------------------------------------------
  // FLOW LOGIC
  // --------------------------------------------------------------
  
  // Step 2 (Preview)
  async function processSelectedFile(file) {
    if (!file) return;
    selectedFile = file;
    statusMsgPreview.textContent = 'Compressing…';
    goToStep(2);
    
    try {
      const compressedBlob = await compressImage(file, 1200, 0.8);
      selectedFile = new File([compressedBlob], 'photo.jpg', { type: 'image/jpeg' });
      
      const previewUrl = URL.createObjectURL(selectedFile);
      previewImage.src = previewUrl;
      
      statusMsgPreview.textContent = 'Ready to upload.';
      confirmUploadBtn.style.display = 'flex';
    } catch (err) {
      console.error(err);
      statusMsgPreview.textContent = 'Error: ' + err.message;
      confirmUploadBtn.style.display = 'none';
    }
  }

  // Step 3 (Upload)
  confirmUploadBtn.addEventListener('click', async () => {
    if (!selectedFile) return;
    
    confirmUploadBtn.disabled = true;
    confirmUploadBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Uploading...';
    statusMsgPreview.textContent = 'Uploading to Cloudinary…';
    
    try {
      const result = await uploadToCloudinary(selectedFile);
      
      currentImageId = result.public_id;
      saveMapping(result.public_id, result.secure_url);
      
      generateQrCode(result.public_id);
      goToStep(3);
    } catch (err) {
      console.error(err);
      statusMsgPreview.textContent = 'Upload failed: ' + err.message;
      confirmUploadBtn.disabled = false;
      confirmUploadBtn.innerHTML = '<i class="fa-solid fa-cloud-arrow-up"></i> Upload & Generate QR';
    }
  });

  // --------------------------------------------------------------
  // VIEW MODE (For Scanned QR Codes)
  // --------------------------------------------------------------
  async function handleViewMode() {
    const path = window.location.pathname;
    const search = window.location.search;
    const hash = window.location.hash;
    let imageId = null;

    if (path.startsWith('/v/')) {
      imageId = path.slice(3);
    } else if (search.includes('v=')) {
      const params = new URLSearchParams(search);
      imageId = params.get('v');
    } else if (hash.startsWith('#/v/')) {
      imageId = hash.slice(4);
    }

    if (!imageId) return false;

    // Instantly clean URL bar
    history.replaceState({}, "", "/");

    // Hide all main pages, show fullscreen view
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    viewContainer.classList.remove('hidden');
    viewContainer.innerHTML = '<div class="error-msg">Loading…</div>';

    try {
      const encodedId = imageId.split('/').map(encodeURIComponent).join('/');
      const cloudinaryUrl = `https://res.cloudinary.com/${CLOUD_NAME}/image/upload/${encodedId}`;
      
      const checkRes = await fetch(cloudinaryUrl, { method: 'GET' });
      if (!checkRes.ok) throw new Error('Not found');

      viewContainer.innerHTML = '';
      const img = document.createElement('img');
      img.src = cloudinaryUrl;
      img.alt = '';
      img.onerror = () => { viewContainer.innerHTML = '<div class="error-msg">Image not found</div>'; };
      img.onclick = () => {
        if (img.requestFullscreen) img.requestFullscreen();
        else if (img.webkitRequestFullscreen) img.webkitRequestFullscreen();
        else if (img.msRequestFullscreen) img.msRequestFullscreen();
      };
      viewContainer.appendChild(img);
    } catch (err) {
      const storedUrl = getMapping(imageId);
      if (storedUrl) {
        viewContainer.innerHTML = '';
        const img = document.createElement('img');
        img.src = storedUrl;
        img.alt = '';
        img.onerror = () => { viewContainer.innerHTML = '<div class="error-msg">Image not found</div>'; };
        img.onclick = () => {
          if (img.requestFullscreen) img.requestFullscreen();
          else if (img.webkitRequestFullscreen) img.webkitRequestFullscreen();
          else if (img.msRequestFullscreen) img.msRequestFullscreen();
        };
        viewContainer.appendChild(img);
      } else {
        viewContainer.innerHTML = '<div class="error-msg">Image not found</div>';
      }
    }
    return true;
  }

  // --------------------------------------------------------------
  // INITIALIZATION & EVENT LISTENERS
  // --------------------------------------------------------------
  uploadBtn.addEventListener('click', () => fileInput.click());
  
  fileInput.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (file) processSelectedFile(file);
    fileInput.value = '';
  });

  // --------------------------------------------------------------
  // RESPONSIVE LAYOUT SWITCH FOR QR SIDE ICONS
  // --------------------------------------------------------------
  function updateQrSideIconsVisibility() {
    const isDesktop = window.innerWidth >= 700;
    // Show side icon containers on desktop only
    const leftContainer = document.getElementById('qrSideActionsDesktopLeft');
    const rightContainer = document.getElementById('qrSideActionsDesktopRight');
    const mobileButtons = document.getElementById('mobileQrButtons');
    if (isDesktop) {
      if (leftContainer) leftContainer.style.display = 'flex';
      if (rightContainer) rightContainer.style.display = 'flex';
      if (mobileButtons) mobileButtons.style.display = 'none';
    } else {
      if (leftContainer) leftContainer.style.display = 'none';
      if (rightContainer) rightContainer.style.display = 'none';
      if (mobileButtons) mobileButtons.style.display = 'flex';
    }
  }

  // Initial call
  updateQrSideIconsVisibility();

  // Listen for resize
  window.addEventListener('resize', updateQrSideIconsVisibility);

  // Bootstrap
  (async function() {
    const isView = await handleViewMode();
    if (!isView) {
      goToStep(1);
    }
  })();
})();