const fs = require('fs');
const { createCanvas } = require('canvas');

function renderIconPng(size, filename) {
    const canvas = createCanvas(size, size);
    const ctx = canvas.getContext('2d');

    // Background gradient (Dark Slate to Emerald)
    const bgGrad = ctx.createLinearGradient(0, 0, size, size);
    bgGrad.addColorStop(0, '#0f172a');
    bgGrad.addColorStop(0.5, '#059669');
    bgGrad.addColorStop(1, '#064e3b');
    ctx.fillStyle = bgGrad;
    
    // Rounded rect for app icon
    const radius = size * 0.22;
    ctx.beginPath();
    ctx.roundRect(0, 0, size, size, radius);
    ctx.fill();

    // Tech Grid lines
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.06)';
    ctx.lineWidth = 2;
    [0.25, 0.5, 0.75].forEach(ratio => {
        ctx.beginPath();
        ctx.moveTo(0, size * ratio);
        ctx.lineTo(size, size * ratio);
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(size * ratio, 0);
        ctx.lineTo(size * ratio, size);
        ctx.stroke();
    });

    // Shield shadow & body
    ctx.shadowColor = 'rgba(0, 0, 0, 0.4)';
    ctx.shadowBlur = size * 0.04;
    ctx.shadowOffsetY = size * 0.02;

    const shieldGrad = ctx.createLinearGradient(0, size * 0.12, 0, size * 0.92);
    shieldGrad.addColorStop(0, 'rgba(16, 185, 129, 0.35)');
    shieldGrad.addColorStop(1, 'rgba(4, 120, 87, 0.65)');

    ctx.fillStyle = shieldGrad;
    ctx.strokeStyle = '#34d399';
    ctx.lineWidth = size * 0.028;
    ctx.lineJoin = 'round';

    ctx.beginPath();
    ctx.moveTo(size * 0.5, size * 0.12);
    ctx.lineTo(size * 0.82, size * 0.25);
    ctx.lineTo(size * 0.82, size * 0.52);
    ctx.bezierCurveTo(size * 0.82, size * 0.72, size * 0.65, size * 0.86, size * 0.5, size * 0.92);
    ctx.bezierCurveTo(size * 0.35, size * 0.86, size * 0.18, size * 0.72, size * 0.18, size * 0.52);
    ctx.lineTo(size * 0.18, size * 0.25);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Reset shadow
    ctx.shadowColor = 'transparent';
    ctx.shadowBlur = 0;
    ctx.shadowOffsetY = 0;

    // Code symbol </>
    ctx.fillStyle = '#ffffff';
    ctx.font = '900 ' + (size * 0.27) + 'px monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('</>', size * 0.5, size * 0.58);

    // Elite Level Badge Star
    ctx.beginPath();
    ctx.arc(size * 0.5, size * 0.30, size * 0.075, 0, Math.PI * 2);
    ctx.fillStyle = '#fbbf24';
    ctx.fill();

    ctx.fillStyle = '#78350f';
    ctx.font = 'bold ' + (size * 0.085) + 'px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('★', size * 0.5, size * 0.305);

    const buffer = canvas.toBuffer('image/png');
    fs.writeFileSync(filename, buffer);
    console.log(filename + ' generated successfully!');
}

renderIconPng(192, 'icon-192.png');
renderIconPng(512, 'icon-512.png');
