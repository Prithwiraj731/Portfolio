import { useEffect, useRef, useState } from 'react';
import { RotateCcw, Shuffle, Volume2, VolumeX } from 'lucide-react';
import impactUrl from '../assets/stack-slash.wav';
import swordUrl from '../assets/sword.mp3';
import {
  SiReact, SiNodedotjs, SiMongodb, SiJavascript, SiPython,
  SiPytorch, SiLinux, SiGit, SiCss, SiExpress,
} from '@icons-pack/react-simple-icons';
import { ENGINEERING_FOCUS } from '../data/content';

const tools = [
  ['React', SiReact, '#73e3ff', 3], ['Node.js', SiNodedotjs, '#98df76', 0],
  ['Python', SiPython, '#ffda66', 1], ['Linux', SiLinux, '#f6efe6', 2],
  ['MongoDB', SiMongodb, '#49de96', 0], ['CSS', SiCss, '#b6a4ff', 3],
  ['PyTorch', SiPytorch, '#ff8764', 1], ['Git', SiGit, '#ff967f', 0],
  ['JavaScript', SiJavascript, '#ffe35e', 3], ['Express', SiExpress, '#f7b2dd', 0],
];

const goal = 5;

function Sword() {
  return (
    <svg className="stack-blade" viewBox="0 0 32 96" aria-hidden="true">
      <path fill="#94fcff" stroke="#07141c" strokeWidth="3" d="M16 2 25 19v48H7V19Z" />
      <path fill="white" d="M16 8v56h-6V20Z" />
      <path fill="#349aca" d="M16 23v41h6V19Z" />
      <path fill="#374052" stroke="#12101b" strokeWidth="3" d="M11 67h10v22H11z" />
      <path fill="#ffd35e" stroke="#12101b" strokeWidth="3" d="M2 59l14 5 14-5v10l-14 5-14-5zM10 87h12v7H10z" />
      <path fill="#e72748" d="m16 63 5 5-5 5-5-5z" />
    </svg>
  );
}

function burst(layer, x, y, armed, unlock) {
  const splash = document.createElement('div');
  splash.className = 'stack-splash';
  splash.style.left = x + 'px';
  splash.style.top = y + 'px';
  layer.append(splash);
  const count = armed || unlock ? 30 : 15;
  for (let i = 0; i < count; i++) {
    const drop = document.createElement('i');
    const angle = Math.random() * Math.PI * 2;
    const distance = (24 + Math.random() * 68) * (armed ? 1.55 : 1);
    const dx = Math.cos(angle) * distance, dy = Math.sin(angle) * distance - 32;
    const spark = i % 4 === 0;
    drop.style.background = spark ? (armed || unlock ? '#92ffff' : '#ffdb89') : i % 2 ? '#ff2140' : '#bc0029';
    const size = 4 + Math.random() * 8;
    drop.style.width = (spark ? 2 : size) + 'px';
    drop.style.height = (spark ? 28 : size * 1.6) + 'px';
    splash.append(drop);
    drop.animate([
      { opacity: 1, transform: 'scale(.5)' },
      { opacity: 1, transform: 'translate(' + dx + 'px,' + dy + 'px) rotate(' + (angle - Math.PI/2) + 'rad)', offset: .38 },
      { opacity: 0, transform: 'translate(' + dx*1.45 + 'px,' + (dy + 86) + 'px) scale(0)' },
    ], { duration: 350 + Math.random()*350, easing: 'ease-out' });
  }
  splash.animate([{ opacity: 1 }, { opacity: 1, offset: .5 }, { opacity: 0 }], { duration: 700 })
    .onfinish = () => splash.remove();
}
function createHitAudio() {
  let context, output;
  const buffers = new Map();
  let lastHit = -Infinity;
  let lastSword = -Infinity;
  const clips = [impactUrl, swordUrl].map(url => ({
    url, bytes: fetch(url).then(response => response.arrayBuffer()).catch(() => null),
  }));

  function unlock() {
    if (!window.AudioContext) return;
    if (!context) {
      context = new AudioContext({ latencyHint: 'interactive' });
      output = context.createGain();
      output.connect(context.destination);
      for (const { url, bytes } of clips) {
        bytes.then(async data => {
          if (data && context.state !== 'closed') buffers.set(url, await context.decodeAudioData(data));
        }).catch(() => {});
      }
    }
    if (context.state === 'suspended') context.resume().catch(() => {});
  }

  function hit(sword) {
    const buffer = buffers.get(sword ? swordUrl : impactUrl);
    if (!buffer || context.state !== 'running') return;
    const now = context.currentTime;
    // A chain reaction should sound like one strike, not ten stacked samples.
    if (now - (sword ? lastSword : lastHit) < .095) return;
    if (sword) lastSword = now;
    lastHit = now;
    const source = context.createBufferSource();
    const gain = context.createGain();
    source.buffer = buffer;
    source.playbackRate.value = sword ? 1 : .84 + Math.random() * .12;
    source.connect(gain).connect(output);
    gain.gain.setValueAtTime(0, now);
    gain.gain.linearRampToValueAtTime(sword ? .74 : .47, now + .004);
    if (!sword) gain.gain.setTargetAtTime(0, now + .13, .045);
    // Skip the leading silence in sword.mp3 without changing the asset.
    source.start(now, sword ? .08 : .142);
  }

  function stop() {
    if (!context) return;
    output.disconnect();
    output = context.createGain();
    output.connect(context.destination);
    lastHit = lastSword = -Infinity;
  }

  return { unlock, hit, stop, dispose: () => context?.close() };
}
export default function TechStack() {
  const tray = useRef(null);
  const effects = useRef(null);
  const [missions, setMissions] = useState({});
  const [active, setActive] = useState(null);
  const mission = missions[active];
  const shuffle = useRef(null);
  const reset = useRef(null);
  const sound = useRef(null);
  const [muted, setMuted] = useState(false);
  const [selected, select] = useState(0);
  const focus = ENGINEERING_FOCUS[tools[selected][3]];

  useEffect(() => {
    const el = tray.current;
    const audio = createHitAudio();
    sound.current = audio;
    let dispose;
    let cancelled = false;
    const observer = new IntersectionObserver(async ([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      const { default: physics } = await import('matter-js');
      if (cancelled) return;
      dispose = setupPhysics(el, physics, shuffle, reset, effects.current, (index, progress) => {
        setActive(index);
        select(index);
        setMissions(prev => ({ ...prev, [index]: progress }));
      }, armed => {
        if (el.dataset.muted !== 'true') audio.hit(armed);
      });
    }, { rootMargin: '250px' });
    observer.observe(el);
    return () => {
      cancelled = true;
      observer.disconnect();
      dispose?.();
      audio.dispose();
      sound.current = null;
    };
  }, []);

  return (
    <article className="tile toolbox" id="stack">
      <div className="tool-head">
        <h3>My stack<span>.</span></h3>
        <div className="stack-controls">
          <button aria-label={muted ? 'Unmute hits' : 'Mute hits'} title={muted ? 'Unmute hits' : 'Mute hits'}
            onClick={() => {
              if (muted) sound.current?.unlock();
              else sound.current?.stop();
              setMuted(!muted);
            }}>
            {muted ? <VolumeX size={18} /> : <Volume2 size={18} />}
          </button>
          <button onClick={() => {
            reset.current?.();
            sound.current?.stop();
            setMissions({});
            setActive(null);
            select(0);
          }}><RotateCcw size={16} /> Reset</button>
          <button onClick={() => shuffle.current?.()}><Shuffle size={16} /> Shuffle</button>
        </div>
      </div>

      <div className="tray-hint" aria-live="polite">
        {!mission ? 'Grab a circle · Hit the red target 5 times to unlock a sword' :
          mission.hits === goal ? <strong>⚔ {tools[active][0]} sword unlocked · Strike any circle</strong> :
            <><span>{tools[active][0]} → <b>{tools[mission.target][0]}</b></span>
              <span className="hit-meter">{Array.from({ length: goal }, (_, i) =>
                <i key={i} className={i < mission.hits ? 'filled' : ''} />)}
                {mission.hits}/5 hits</span></>}
      </div>
      <div className="stack-field">
      <div className="tool-tray" ref={tray} data-muted={muted}
        onPointerDownCapture={() => { if (!muted) sound.current?.unlock(); }}>
        {tools.map(([name, Icon, color], i) => (
          <button key={name} title={name} aria-label={name} aria-pressed={selected === i}
            data-target={mission?.target === i && mission.hits < goal}
            data-armed={missions[i]?.hits === goal}
            onClick={() => select(i)} style={{ background: color }}>
            <Icon size="53%" aria-hidden="true" />
            {missions[i]?.hits === goal && <Sword />}
          </button>
        ))}
      </div>
      <div ref={effects} className="stack-effects" aria-hidden="true" />
      </div>
      <div className="tool-detail" aria-live="polite">
        <h4>{tools[selected][0]} <span>/ {focus.title}</span></h4>
        <p>{focus.desc}</p>
      </div>
    </article>
  );
}

function setupPhysics(el, { Engine, Bodies, Body, Composite, Sleeping, Events }, shuffle, reset, effects, report, playHit) {
  const icons = [...el.children];
  const engine = Engine.create({ enableSleeping: true, positionIterations: 10 });
  engine.gravity.y = .82;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  let balls, width, height, radius, drag, frame, last;
  const clamp = (value, limit) => Math.max(radius, Math.min(limit - radius, value));
  function paint() {
    balls.forEach((ball, i) => {
      const { x, y } = ball.position;
      icons[i].style.transform = 'translate(' + (x-radius) + 'px,' + (y-radius) + 'px)';
    });
  }
  // Drive a real dynamic body toward the pointer so the solver transfers momentum.
  // Short steps keep a fast swipe from passing through a smaller mobile token.
  const step = 1000 / 120;
  const impacts = new Set();
  const missions = [];
  const cooldowns = new Map();
  let attacker;
  let attackUntil = 0;

  function arm(index) {
    attacker = index;
    const target = Math.floor(Math.random() * (tools.length - 1));
    missions[index] ??= { target: target >= index ? target + 1 : target, hits: 0 };
    report(index, missions[index]);
  }

  function strike(other) {
    const now = engine.timing.timestamp;
    if (now < (cooldowns.get(other) ?? 0)) return;
    cooldowns.set(other, now + 240);
    const source = balls[attacker];
    const mission = missions[attacker];
    const armed = mission.hits === goal;
    const correct = !armed && other === balls[mission.target];
    const unlock = correct && mission.hits === goal - 1;
    if (correct) {
      missions[attacker] = { ...mission, hits: mission.hits + 1 };
      report(attacker, missions[attacker]);
    }
    playHit(armed || unlock);
    if (reduced.matches) return;
    const dx = other.position.x - source.position.x;
    const dy = other.position.y - source.position.y;
    const power = armed ? 43 : Math.min(32, 16 + other.speed);
    const scale = power / Math.max(1, Math.hypot(dx, dy));
    Sleeping.set(other, false);
    Body.setVelocity(other, { x: dx * scale, y: dy * scale - power * .44 });
    burst(effects, other.position.x - dx*.32, other.position.y - dy*.32, armed, unlock);
    const victim = icons[balls.indexOf(other)];
    victim.animate([{ filter: 'brightness(2)', scale: '.78' }, { filter: 'none', scale: '1' }], { duration: 180 });
    const sword = icons[attacker].querySelector('.stack-blade');
    sword?.animate([{ rotate: '-60deg' }, { rotate: '85deg' }, { rotate: '0deg' }], { duration: 260 });
  }
  Events.on(engine, 'collisionStart', ({ pairs }) => {
    const source = balls[attacker];
    if (!source || engine.timing.timestamp > attackUntil || source.speed < 1) return;
    for (const { bodyA, bodyB } of pairs) {
      const other = bodyA === source ? bodyB : bodyB === source ? bodyA : null;
      if (other && !other.isStatic) impacts.add(other);
    }
  });

  function simulate() {
    let swingAngle;
    if (drag) {
      const { ball, x, y } = drag;
      const dx = x - ball.position.x, dy = y - ball.position.y;
      const factor = Math.min(1.4, 28 / Math.hypot(dx, dy));
      if (missions[attacker].hits === goal && Math.hypot(dx, dy) > 1) swingAngle = Math.atan2(dy, dx);
      Sleeping.set(ball, false);
      Body.setVelocity(ball, { x: dx * factor, y: dy * factor });
    }
    Engine.update(engine, step);
    // The blade reaches beyond the circle in the direction of the swing.
    if (swingAngle !== undefined && engine.timing.timestamp < attackUntil) {
      const { ball } = drag;
      const angle = swingAngle;
      if (ball.speed > 1) {
        icons[attacker].style.setProperty('--aim', (angle + Math.PI/2) + 'rad');
        const tipX = ball.position.x + Math.cos(angle) * radius * 2.3;
        const tipY = ball.position.y + Math.sin(angle) * radius * 2.3;
        for (const other of balls) {
          if (other !== ball && Math.hypot(other.position.x-tipX, other.position.y-tipY) < radius * 1.16) impacts.add(other);
        }
      }
    }
    for (const other of impacts) strike(other);
    impacts.clear();
  }

  let elapsed = 0;
  function tick(now) {
    frame = null;
    elapsed += Math.max(0, Math.min(50, now - last));
    last = now;
    while (elapsed >= step) {
      simulate();
      elapsed -= step;
    }
    paint();
    if (drag || balls.some(ball => !ball.isSleeping)) frame = requestAnimationFrame(tick);
  }
  function wake() {
    if (frame) return;
    last = performance.now();
    frame = requestAnimationFrame(tick);
  }
  function arrange(order) {
    drag = null;
    attackUntil = 0;
    cooldowns.clear();
    Composite.clear(engine.world, false);
    width = el.clientWidth;
    height = el.clientHeight;
    radius = icons[0].offsetWidth / 2;
    const cols = Math.min(icons.length, Math.floor(width / (radius * 2 + 2)));
    balls = order.map(i => Bodies.circle(
      (i % cols + .5) * width / cols, height - radius - Math.floor(i / cols) * (2*radius + 3),
      radius, { restitution: reduced.matches ? .25 : .88, friction: .018, frictionAir: .012, inertia: Infinity }
    ));
    const wall = (x, y, w, h) => Bodies.rectangle(x, y, w, h, { isStatic: true });
    Composite.add(engine.world, [...balls, wall(width/2, height+50, width, 100),
      wall(width/2, -50, width, 100), wall(-50, height/2, 100, height),
      wall(width+50, height/2, 100, height)]);
    paint();
    wake();
  }
  const indices = icons.map((_, i) => i);
  el.classList.add('interactive');
  const resize = new ResizeObserver(() => arrange(indices));
  resize.observe(el);
  reset.current = () => {
    missions.length = 0;
    attacker = undefined;
    impacts.clear();
    effects.replaceChildren();
    icons.forEach(icon => {
      icon.getAnimations().forEach(animation => animation.cancel());
      icon.style.removeProperty('--aim');
    });
    Engine.clear(engine);
    arrange(indices);
  };
  shuffle.current = () => {
    attackUntil = 0;
    if (reduced.matches) return arrange(indices.slice().sort(() => Math.random() - .5));
    balls.forEach(ball => {
      Sleeping.set(ball, false);
      Body.setVelocity(ball, { x: Math.random()*32-16, y: -12-Math.random()*10 });
    });
    wake();
  };
  function start(e) {
    const icon = e.target.closest('button');
    if (!icon || !balls || drag || e.button !== 0) return;
    arm(icons.indexOf(icon));
    attackUntil = 0;
    cooldowns.clear();
    const ball = balls[attacker];
    icon.setPointerCapture(e.pointerId);
    Sleeping.set(ball, false);
    drag = { ball, id: e.pointerId, x: ball.position.x, y: ball.position.y,
      px: e.clientX, py: e.clientY, vx: 0, vy: 0, time: e.timeStamp };
    wake();
  }
  function move(e) {
    if (drag?.id !== e.pointerId) return;
    const dx = e.clientX - drag.px, dy = e.clientY - drag.py;
    if (dx || dy) attackUntil = engine.timing.timestamp + 140;
    const rate = 16.67 / Math.max(5, e.timeStamp - drag.time);
    drag.x = clamp(drag.x + dx, width);
    drag.y = clamp(drag.y + dy, height);
    Object.assign(drag, { vx: dx * rate, vy: dy * rate, px: e.clientX, py: e.clientY, time: e.timeStamp });
  }
  function release(e) {
    if (drag?.id !== e.pointerId) return;
    const { ball, vx, vy, time } = drag;
    const speed = reduced.matches || e.timeStamp - time > 85 ? 0 : Math.min(1.6, 32 / Math.hypot(vx, vy));
    if (speed && Math.hypot(vx, vy) > 2) attackUntil = engine.timing.timestamp + 480;
    Body.setVelocity(ball, { x: vx * speed, y: vy * speed });
    drag = null;
    wake();
  }
  el.addEventListener('pointerdown', start);
  el.addEventListener('pointermove', move);
  el.addEventListener('lostpointercapture', release);
  return () => {
    cancelAnimationFrame(frame);
    resize.disconnect();
    el.removeEventListener('pointerdown', start);
    el.removeEventListener('pointermove', move);
    el.removeEventListener('lostpointercapture', release);
    shuffle.current = null;
    reset.current = null;
    Events.off(engine, 'collisionStart');
    Engine.clear(engine);
  };
}
