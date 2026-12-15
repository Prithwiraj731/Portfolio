import { useRef, useState } from 'react';
import { ScanLine, Undo2 } from 'lucide-react';
import heroImage from '../assets/hero1.webp';
import LanguageScan from './LanguageScan';
import './Portrait.css';

// Sample the original once. The scan reuses this texture as the pointer moves.
function drawPrint(img, canvas) {
  const columns = 144;
  const rows = 180;
  const pitch = 8;
  const ctx = canvas.getContext('2d');
  if (!ctx) return false;
  ctx.drawImage(img, 0, 0, columns, rows);
  const pixels = ctx.getImageData(0, 0, columns, rows).data;
  ctx.clearRect(0, 0, columns, rows);
  ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
  ctx.globalCompositeOperation = 'source-in';
  ctx.fillStyle = '#061c19';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.globalCompositeOperation = 'source-over';

  for (let i = 0; i < rows * columns; i++) {
    const offset = i * 4;
    if (pixels[offset + 3] < 128) continue;
    const light = (pixels[offset] + pixels[offset + 1] * 2 + pixels[offset + 2]) / 1020;
    const x = (i % columns + 0.5) * pitch;
    const y = (Math.floor(i / columns) + 0.5) * pitch;
    const edge = Math.abs(pixels[offset + 1] - (pixels[offset + 5] ?? 0)) / 255;
    const tone = Math.min(1, Math.sqrt(light) + edge * 1.6);
    ctx.fillStyle = tone > .8 ? '#dbfff0' : '#3effae';
    ctx.beginPath();
    ctx.arc(x, y, .4 + tone * 3.65, 0, Math.PI * 2);
    ctx.fill();
  }
  return true;
}

export default function Portrait() {
  const print = useRef(null);
  const [ready, setReady] = useState(false);
  const [active, setActive] = useState(false);

  function track(event) {
    if (active || event.pointerType === 'touch' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const surface = event.currentTarget;
    const rect = surface.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    surface.style.setProperty('--shift', (x / rect.width - .5) * 15 + 'px');
    surface.style.setProperty('--scan-y', (y / rect.height * 100) + '%');
    surface.style.setProperty('--rotation', (x / rect.width - .5) * 40 + 'deg');
    surface.dataset.tracking = 'true';
  }

  return (
    <div className="hero__visual">
      <button type="button" className="portrait" disabled={!ready}
        aria-label="Scan portrait to reveal JavaScript, Python, C and Bash" aria-pressed={active}
        onPointerMove={track}
        onPointerLeave={event => {
          delete event.currentTarget.dataset.tracking;
          event.currentTarget.style.removeProperty('--rotation');
          event.currentTarget.style.removeProperty('--shift');
        }}
        onClick={event => {
          delete event.currentTarget.dataset.tracking;
          setActive(!active);
        }}>
        <svg aria-hidden="true" className="portrait__scale" viewBox="0 0 500 500">
          {Array.from({ length: 120 }, (_, i) => (
            <path key={i} transform={`rotate(${i * 3} 250 250)`}
              d={i % 10 === 0 ? 'M250 3v12' : 'M250 4v4'} stroke="currentColor" />
          ))}
          <circle cx="250" cy="9" transform="rotate(32 250 250)" r="4" fill="#00704b" />
        </svg>
        <svg className="portrait__orbit" aria-hidden="true" viewBox="0 0 500 500">
          <ellipse cx="250" cy="250" rx="283" ry="109" stroke="currentColor" fill="none" />
          <ellipse cx="250" cy="250" rx="278" ry="103" stroke="currentColor" strokeDasharray="2 7" fill="none" />
          <circle cx="533" cy="250" r="6" fill="#058a58" />
          <circle cx="-33" cy="250" r="5" fill="#058a58" />
        </svg>
        <img src={heroImage} alt="" width="1080" height="1350" fetchPriority="high"
          onLoad={event => setReady(drawPrint(event.currentTarget, print.current))} />
        <canvas ref={print} width="1152" height="1440" aria-hidden="true" />
        <span aria-hidden="true" className="portrait__beam" />
        {ready && <LanguageScan />}
        {ready && <span className="portrait__control">
          {active ? <Undo2 size={17} /> : <ScanLine size={17} />}
          {active ? 'Reset scan' : 'Scan portrait'}
        </span>}
      </button>
    </div>
  );
}
