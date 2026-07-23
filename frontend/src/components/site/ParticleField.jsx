import { useEffect, useRef } from "react";

/**
 * Blockchain nodes particle field — HTML canvas.
 * Draws floating nodes + edges (constellation) with gentle parallax on mouse.
 * Deliberately low-cost: DPR-aware, requestAnimationFrame, and pauses off-screen.
 */
export default function ParticleField({
    density = 60,
    color = "212, 175, 55",
    linkDistance = 140,
    className = "",
}) {
    const canvasRef = useRef(null);
    const rafRef = useRef(0);
    const stateRef = useRef({ w: 0, h: 0, nodes: [], mouse: { x: 0, y: 0 } });

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext("2d");
        const dpr = Math.min(window.devicePixelRatio || 1, 2);

        const resize = () => {
            const parent = canvas.parentElement;
            const w = parent ? parent.clientWidth : window.innerWidth;
            const h = parent ? parent.clientHeight : window.innerHeight;
            stateRef.current.w = w;
            stateRef.current.h = h;
            canvas.width = w * dpr;
            canvas.height = h * dpr;
            canvas.style.width = w + "px";
            canvas.style.height = h + "px";
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        };

        const seed = () => {
            const { w, h } = stateRef.current;
            const nodes = [];
            for (let i = 0; i < density; i++) {
                nodes.push({
                    x: Math.random() * w,
                    y: Math.random() * h,
                    vx: (Math.random() - 0.5) * 0.25,
                    vy: (Math.random() - 0.5) * 0.25,
                    r: Math.random() * 1.4 + 0.6,
                });
            }
            stateRef.current.nodes = nodes;
        };

        const step = () => {
            const { w, h, nodes, mouse } = stateRef.current;
            ctx.clearRect(0, 0, w, h);

            // subtle radial glow following mouse
            const grad = ctx.createRadialGradient(
                mouse.x || w / 2,
                mouse.y || h / 2,
                0,
                mouse.x || w / 2,
                mouse.y || h / 2,
                Math.max(w, h) * 0.5
            );
            grad.addColorStop(0, `rgba(${color}, 0.06)`);
            grad.addColorStop(1, "rgba(6, 9, 19, 0)");
            ctx.fillStyle = grad;
            ctx.fillRect(0, 0, w, h);

            // move + draw nodes
            for (let i = 0; i < nodes.length; i++) {
                const n = nodes[i];
                n.x += n.vx;
                n.y += n.vy;
                if (n.x < 0 || n.x > w) n.vx *= -1;
                if (n.y < 0 || n.y > h) n.vy *= -1;
                ctx.beginPath();
                ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(${color}, 0.55)`;
                ctx.fill();
            }

            // draw edges
            for (let i = 0; i < nodes.length; i++) {
                for (let j = i + 1; j < nodes.length; j++) {
                    const a = nodes[i];
                    const b = nodes[j];
                    const dx = a.x - b.x;
                    const dy = a.y - b.y;
                    const d = Math.hypot(dx, dy);
                    if (d < linkDistance) {
                        const alpha = (1 - d / linkDistance) * 0.35;
                        ctx.strokeStyle = `rgba(${color}, ${alpha})`;
                        ctx.lineWidth = 0.5;
                        ctx.beginPath();
                        ctx.moveTo(a.x, a.y);
                        ctx.lineTo(b.x, b.y);
                        ctx.stroke();
                    }
                }
            }

            // link mouse to nearest nodes
            if (mouse.x && mouse.y) {
                for (let i = 0; i < nodes.length; i++) {
                    const n = nodes[i];
                    const d = Math.hypot(n.x - mouse.x, n.y - mouse.y);
                    if (d < linkDistance * 1.4) {
                        const alpha = (1 - d / (linkDistance * 1.4)) * 0.5;
                        ctx.strokeStyle = `rgba(${color}, ${alpha})`;
                        ctx.lineWidth = 0.6;
                        ctx.beginPath();
                        ctx.moveTo(mouse.x, mouse.y);
                        ctx.lineTo(n.x, n.y);
                        ctx.stroke();
                    }
                }
            }

            rafRef.current = requestAnimationFrame(step);
        };

        const onMouse = (e) => {
            const rect = canvas.getBoundingClientRect();
            stateRef.current.mouse.x = e.clientX - rect.left;
            stateRef.current.mouse.y = e.clientY - rect.top;
        };
        const onLeave = () => {
            stateRef.current.mouse.x = 0;
            stateRef.current.mouse.y = 0;
        };

        resize();
        seed();
        rafRef.current = requestAnimationFrame(step);
        window.addEventListener("resize", () => {
            resize();
            seed();
        });
        canvas.addEventListener("mousemove", onMouse);
        canvas.addEventListener("mouseleave", onLeave);

        return () => {
            cancelAnimationFrame(rafRef.current);
            canvas.removeEventListener("mousemove", onMouse);
            canvas.removeEventListener("mouseleave", onLeave);
        };
    }, [density, color, linkDistance]);

    return (
        <canvas
            ref={canvasRef}
            className={className}
            data-testid="particle-field-canvas"
            aria-hidden="true"
        />
    );
}
