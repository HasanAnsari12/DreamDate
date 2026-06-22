// Data utilities for encoding/decoding plans and rendering memory cards

// Base64 serialization for sharing links
export const serializeData = (data) => {
  try {
    const payload = {
      dt: data.dateType,
      d: data.date,
      t: data.time,
      m: data.mood,
      l: data.location,
      dr: data.dress,
      f: data.food,
      mu: data.music,
      v: data.dateVibe,
      n: data.loveNote
    };
    const json = JSON.stringify(payload);
    // Use btoa with encodeURIComponent for safe utf-8 base64
    return btoa(encodeURIComponent(json).replace(/%([0-9A-F]{2})/g, (match, p1) => {
      return String.fromCharCode(parseInt(p1, 16));
    }));
  } catch (error) {
    console.error("Error serializing date plan:", error);
    return "";
  }
};

// Base64 deserialization
export const deserializeData = (str) => {
  try {
    if (!str) return null;
    const decoded = decodeURIComponent(Array.prototype.map.call(atob(str), (c) => {
      return '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2);
    }).join(''));
    const payload = JSON.parse(decoded);
    return {
      dateType: payload.dt,
      date: payload.d,
      time: payload.t,
      mood: payload.m,
      location: payload.l,
      dress: payload.dr,
      food: payload.f,
      music: payload.mu,
      dateVibe: payload.v,
      loveNote: payload.n
    };
  } catch (error) {
    console.error("Error deserializing date plan:", error);
    return null;
  }
};

// Formats a YYYY-MM-DD date string into a beautiful readable format
export const formatDateString = (dateStr) => {
  if (!dateStr) return 'Not selected';
  try {
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', options);
  } catch (e) {
    return dateStr;
  }
};

// Draws a beautiful memory card to a Canvas and initiates download
export const downloadMemoryCard = (data) => {
  const canvas = document.createElement('canvas');
  // Dimensions for high-res Instagram-shareable card
  canvas.width = 1000;
  canvas.height = 1450;
  const ctx = canvas.getContext('2d');

  if (!ctx) return;

  // 1. Draw rich dark base gradient
  const bgGrad = ctx.createLinearGradient(0, 0, 0, canvas.height);
  bgGrad.addColorStop(0, '#070B1F');
  bgGrad.addColorStop(0.5, '#0E1338');
  bgGrad.addColorStop(1, '#050716');
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // 2. Draw romantic pink/purple glowing background spheres
  const drawGlow = (x, y, radius, color) => {
    const glowGrad = ctx.createRadialGradient(x, y, 0, x, y, radius);
    glowGrad.addColorStop(0, color);
    glowGrad.addColorStop(1, 'transparent');
    ctx.fillStyle = glowGrad;
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, Math.PI * 2);
    ctx.fill();
  };
  drawGlow(canvas.width, 200, 450, 'rgba(255, 77, 141, 0.15)'); // Top-right glow
  drawGlow(0, canvas.height - 200, 500, 'rgba(138, 43, 226, 0.12)'); // Bottom-left glow

  // 3. Draw outer premium double borders
  // Outer pink border
  ctx.strokeStyle = '#FF4D8D';
  ctx.lineWidth = 10;
  ctx.strokeRect(30, 30, canvas.width - 60, canvas.height - 60);

  // Inner thin border
  ctx.strokeStyle = 'rgba(255, 133, 161, 0.3)';
  ctx.lineWidth = 2;
  ctx.strokeRect(45, 45, canvas.width - 90, canvas.height - 90);

  // 4. Draw card headers & typography
  // Small pre-header
  ctx.fillStyle = '#FF85A1';
  ctx.font = 'bold 22px "Outfit", sans-serif';
  ctx.textAlign = 'center';
  ctx.letterSpacing = '6px';
  ctx.fillText('OUR DREAM DATE EXPERIENCE', canvas.width / 2, 110);

  // Big romantic title
  ctx.fillStyle = '#FFFFFF';
  ctx.font = '80px "Sacramento", "Playfair Display", Georgia, serif';
  ctx.fillText('DreamDate Invitation', canvas.width / 2, 190);

  // Sweet sub-header
  ctx.fillStyle = 'rgba(255, 255, 255, 0.6)';
  ctx.font = '20px "Outfit", sans-serif';
  ctx.letterSpacing = '2px';
  ctx.fillText('DESIGNED TO CREATE A BEAUTIFUL MEMORY', canvas.width / 2, 235);

  // Decorative double heart line
  ctx.fillStyle = '#FF4D8D';
  ctx.font = '32px "Outfit", sans-serif';
  ctx.fillText('💖  ✨  💖', canvas.width / 2, 280);

  // 5. Draw central glassmorphic experience sheet
  const cardX = 90;
  const cardY = 320;
  const cardW = canvas.width - 180;
  const cardH = 990;

  // Semi-transparent card back
  ctx.fillStyle = 'rgba(17, 24, 39, 0.75)';
  ctx.beginPath();
  ctx.roundRect(cardX, cardY, cardW, cardH, 24);
  ctx.fill();

  // Glass card border
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.08)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(cardX, cardY, cardW, cardH, 24);
  ctx.stroke();

  // Draw card corner decorations (romantic scroll elements)
  const drawCornerHeart = (x, y, flipX, flipY) => {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(flipX ? -1 : 1, flipY ? -1 : 1);
    ctx.fillStyle = 'rgba(255, 77, 141, 0.4)';
    ctx.font = '24px "Outfit", sans-serif';
    ctx.fillText('❤', 20, 20);
    ctx.restore();
  };
  drawCornerHeart(cardX + 10, cardY + 10, false, false);
  drawCornerHeart(cardX + cardW - 10, cardY + 10, true, false);
  drawCornerHeart(cardX + 10, cardY + cardH - 10, false, true);
  drawCornerHeart(cardX + cardW - 10, cardY + cardH - 10, true, true);

  // 6. Draw selection items
  const items = [
    { label: 'Date Theme', val: data.dateType || 'Not chosen', color: '#FF4D8D' },
    { label: 'Selected Date', val: formatDateString(data.date), color: '#3B82F6' },
    { label: 'Time of Day', val: data.time || 'Not chosen', color: '#F59E0B' },
    { label: 'Vibe & Mood', val: data.mood || 'Not chosen', color: '#10B981' },
    { label: 'Destination', val: data.location || 'Not chosen', color: '#8B5CF6' },
    { label: 'Dress Code', val: data.dress || 'Not chosen', color: '#EC4899' },
    { label: 'Food Plan', val: data.food || 'Not chosen', color: '#EF4444' },
    { label: 'Soundtrack', val: data.music || 'Not chosen', color: '#06B6D4' },
    { label: 'Date Vibe', val: data.dateVibe || 'Not chosen', color: '#FF7A00' }
  ];

  const startX = cardX + 60;
  const startY = cardY + 70;
  const colW = (cardW - 120) / 2;
  const rowH = 105;

  items.forEach((item, index) => {
    const col = index % 2;
    const row = Math.floor(index / 2);
    const x = startX + col * colW;
    const y = startY + row * rowH;

    // Draw bullet indicator
    ctx.fillStyle = item.color;
    ctx.beginPath();
    ctx.arc(x, y - 8, 8, 0, Math.PI * 2);
    ctx.fill();

    // Adding glow to bullet
    ctx.shadowColor = item.color;
    ctx.shadowBlur = 10;
    ctx.fillStyle = item.color;
    ctx.beginPath();
    ctx.arc(x, y - 8, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.shadowBlur = 0; // Reset shadow

    // Label
    ctx.fillStyle = 'rgba(255, 255, 255, 0.45)';
    ctx.font = 'bold 18px "Outfit", sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText(item.label.toUpperCase(), x + 24, y - 10);

    // Value
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '28px "Outfit", sans-serif';
    ctx.fillText(item.val, x + 24, y + 20);
  });

  // 7. Personal Love Note Envelope Box
  if (data.loveNote) {
    const noteX = cardX + 50;
    const noteY = cardY + 540;
    const noteW = cardW - 100;
    const noteH = 260;

    // Background parchment
    ctx.fillStyle = 'rgba(255, 255, 255, 0.03)';
    ctx.beginPath();
    ctx.roundRect(noteX, noteY, noteW, noteH, 16);
    ctx.fill();
    ctx.strokeStyle = 'rgba(255, 77, 141, 0.15)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.roundRect(noteX, noteY, noteW, noteH, 16);
    ctx.stroke();

    // Icon & Header
    ctx.fillStyle = '#FF85A1';
    ctx.font = '24px "Outfit"';
    ctx.fillText('💌', noteX + 25, noteY + 38);

    ctx.fillStyle = 'rgba(255, 255, 255, 0.35)';
    ctx.font = 'bold 16px "Outfit", sans-serif';
    ctx.fillText('A PERSONAL NOTE FOR YOU', noteX + 65, noteY + 33);

    // Wrapped note text
    ctx.fillStyle = '#FFF5F7';
    ctx.font = 'italic 24px "Playfair Display", Georgia, serif';
    ctx.textAlign = 'left';

    const words = data.loveNote.split(' ');
    let line = '';
    let lineY = noteY + 85;
    const maxLineWidth = noteW - 60;
    const maxLines = 4;
    let linesDrawn = 0;

    for (let n = 0; n < words.length; n++) {
      const testLine = line + words[n] + ' ';
      const metrics = ctx.measureText(testLine);
      const testWidth = metrics.width;
      if (testWidth > maxLineWidth && n > 0) {
        if (linesDrawn < maxLines - 1) {
          ctx.fillText(line, noteX + 30, lineY);
          line = words[n] + ' ';
          lineY += 36;
          linesDrawn++;
        } else {
          ctx.fillText(line.trim() + '...', noteX + 30, lineY);
          line = '';
          linesDrawn++;
          break;
        }
      } else {
        line = testLine;
      }
    }
    if (line && linesDrawn < maxLines) {
      ctx.fillText(line, noteX + 30, lineY);
    }
  }

  // 8. Footer quote inside card
  ctx.fillStyle = '#FF85A1';
  ctx.font = 'italic 24px "Playfair Display", Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('“I don’t want to plan a perfect date.', canvas.width / 2, cardY + cardH - 110);
  ctx.fillText('I want to create a beautiful memory with you.”', canvas.width / 2, cardY + cardH - 75);

  // Watermark
  ctx.fillStyle = 'rgba(255, 255, 255, 0.25)';
  ctx.font = '16px "Outfit", sans-serif';
  ctx.letterSpacing = '1px';
  ctx.fillText('MADE WITH DREAMDATE', canvas.width / 2, cardY + cardH - 30);

  // 9. Trigger PNG Download (Using robust Blob URL mapping)
  try {
    canvas.toBlob((blob) => {
      if (!blob) {
        console.error("Failed to convert canvas to Blob");
        return;
      }
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.download = `DreamDate_Memory_${data.dateType || 'Plan'}.png`;
      link.href = url;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      
      // Delay revoking the object URL to ensure the browser has initiated the download stream
      setTimeout(() => {
        URL.revokeObjectURL(url);
      }, 3000);
    }, 'image/png');
  } catch (error) {
    console.error("Failed to generate memory card download:", error);
  }
};
