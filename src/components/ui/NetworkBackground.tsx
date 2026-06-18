import { useEffect, useRef } from 'react';

interface Node {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  alpha: number;
  color: string;
  pulsePhase: number;
  pulseSpeed: number;
  type: 'router' | 'switch' | 'olt' | 'onu' | 'server';
}

interface Packet {
  fromNode: number;
  toNode: number;
  progress: number;
  speed: number;
  color: string;
  size: number;
}

export default function NetworkBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId: number;
    let time = 0;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const nodeTypes = ['router', 'switch', 'olt', 'onu', 'server'] as const;
    const nodeColors: Record<string, string> = {
      router: '0, 212, 255',
      switch: '0, 255, 136',
      olt: '0, 150, 255',
      onu: '255, 165, 0',
      server: '139, 92, 246',
    };

    const nodeCount = Math.min(50, Math.floor((canvas.width * canvas.height) / 25000));
    const nodes: Node[] = [];

    for (let i = 0; i < nodeCount; i++) {
      const type = nodeTypes[Math.floor(Math.random() * nodeTypes.length)];
      nodes.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        radius: type === 'router' ? 3 : type === 'server' ? 2.5 : type === 'olt' ? 2.8 : 1.5,
        alpha: Math.random() * 0.4 + 0.2,
        color: nodeColors[type],
        pulsePhase: Math.random() * Math.PI * 2,
        pulseSpeed: Math.random() * 0.02 + 0.01,
        type,
      });
    }

    const packets: Packet[] = [];
    const spawnPacket = () => {
      if (packets.length > 15) return;
      const from = Math.floor(Math.random() * nodes.length);
      let to = Math.floor(Math.random() * nodes.length);
      while (to === from) to = Math.floor(Math.random() * nodes.length);
      const dx = nodes[to].x - nodes[from].x;
      const dy = nodes[to].y - nodes[from].y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist > 300) return;
      packets.push({
        fromNode: from,
        toNode: to,
        progress: 0,
        speed: Math.random() * 0.015 + 0.005,
        color: `rgba(0, 212, 255, ${Math.random() * 0.6 + 0.3})`,
        size: Math.random() * 2 + 1,
      });
    };

    const draw = () => {
      time++;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Update nodes
      for (const node of nodes) {
        node.x += node.vx;
        node.y += node.vy;
        node.pulsePhase += node.pulseSpeed;

        if (node.x < 0) node.x = canvas.width;
        if (node.x > canvas.width) node.x = 0;
        if (node.y < 0) node.y = canvas.height;
        if (node.y > canvas.height) node.y = 0;
      }

      // Draw connections
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = nodes[i].x - nodes[j].x;
          const dy = nodes[i].y - nodes[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 180) {
            const lineAlpha = (1 - dist / 180) * 0.12;
            const pulse = Math.sin(time * 0.02 + i * 0.1) * 0.03;
            ctx.beginPath();
            ctx.moveTo(nodes[i].x, nodes[i].y);
            ctx.lineTo(nodes[j].x, nodes[j].y);
            ctx.strokeStyle = `rgba(0, 200, 255, ${lineAlpha + pulse})`;
            ctx.lineWidth = 0.6;
            ctx.stroke();
          }
        }
      }

      // Draw nodes
      for (const node of nodes) {
        const pulse = Math.sin(node.pulsePhase) * 0.3 + 0.7;

        // Glow
        const gradient = ctx.createRadialGradient(
          node.x, node.y, 0,
          node.x, node.y, node.radius * 4
        );
        gradient.addColorStop(0, `rgba(${node.color}, ${node.alpha * pulse * 0.4})`);
        gradient.addColorStop(1, `rgba(${node.color}, 0)`);
        ctx.beginPath();
        ctx.arc(node.x, node.y, node.radius * 4, 0, Math.PI * 2);
        ctx.fillStyle = gradient;
        ctx.fill();

        // Core
        ctx.beginPath();
        ctx.arc(node.x, node.y, node.radius * pulse, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${node.color}, ${node.alpha * pulse})`;
        ctx.fill();

        // Shape indicators
        if (node.type === 'router' || node.type === 'olt') {
          ctx.beginPath();
          const r = node.radius * 2 * pulse;
          const sides = node.type === 'router' ? 6 : 4;
          for (let s = 0; s < sides; s++) {
            const angle = (s / sides) * Math.PI * 2 - Math.PI / 2;
            const px = node.x + r * Math.cos(angle);
            const py = node.y + r * Math.sin(angle);
            if (s === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
          }
          ctx.closePath();
          ctx.strokeStyle = `rgba(${node.color}, ${node.alpha * pulse * 0.3})`;
          ctx.lineWidth = 0.5;
          ctx.stroke();
        }
      }

      // Spawn and draw packets
      if (Math.random() < 0.03) spawnPacket();

      for (let i = packets.length - 1; i >= 0; i--) {
        const pkt = packets[i];
        pkt.progress += pkt.speed;

        if (pkt.progress >= 1) {
          packets.splice(i, 1);
          continue;
        }

        const from = nodes[pkt.fromNode];
        const to = nodes[pkt.toNode];
        const px = from.x + (to.x - from.x) * pkt.progress;
        const py = from.y + (to.y - from.y) * pkt.progress;

        // Packet trail
        const trailLen = 0.08;
        const tx = from.x + (to.x - from.x) * Math.max(0, pkt.progress - trailLen);
        const ty = from.y + (to.y - from.y) * Math.max(0, pkt.progress - trailLen);

        const tGradient = ctx.createLinearGradient(tx, ty, px, py);
        tGradient.addColorStop(0, 'rgba(0, 212, 255, 0)');
        tGradient.addColorStop(1, pkt.color);

        ctx.beginPath();
        ctx.moveTo(tx, ty);
        ctx.lineTo(px, py);
        ctx.strokeStyle = tGradient;
        ctx.lineWidth = pkt.size;
        ctx.stroke();

        // Packet head glow
        ctx.beginPath();
        ctx.arc(px, py, pkt.size * 1.5, 0, Math.PI * 2);
        ctx.fillStyle = pkt.color;
        ctx.fill();
      }

      // Occasional scan line
      const scanY = (time * 0.5) % canvas.height;
      if (Math.random() < 0.002) {
        ctx.fillStyle = 'rgba(0, 212, 255, 0.03)';
        ctx.fillRect(0, scanY - 1, canvas.width, 2);
      }

      animationId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0"
      style={{ opacity: 0.5 }}
    />
  );
}
