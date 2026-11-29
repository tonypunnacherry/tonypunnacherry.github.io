import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
} from "react";
import { cn } from "@/lib/utils";

export interface GlobeIconItem {
  id: string;
  label: string;
  src: string;
}

interface InteractiveIconGlobeProps {
  items: GlobeIconItem[];
  radius?: number;
  className?: string;
}

interface Vec3 {
  x: number;
  y: number;
  z: number;
}

function createFibonacciSphere(count: number, radius: number): Vec3[] {
  if (count <= 0) return [];
  const points: Vec3[] = [];
  const goldenAngle = Math.PI * (3 - Math.sqrt(5));

  for (let i = 0; i < count; i++) {
    const yNorm = count === 1 ? 0 : 1 - (i / (count - 1)) * 2;
    const radial = Math.sqrt(Math.max(0, 1 - yNorm * yNorm));
    const theta = goldenAngle * i;

    points.push({
      x: Math.cos(theta) * radial * radius,
      y: yNorm * radius,
      z: Math.sin(theta) * radial * radius,
    });
  }

  return points;
}

function rotatePoint(p: Vec3, rx: number, ry: number): Vec3 {
  // Rotate around Y (yaw)
  const cosY = Math.cos(ry);
  const sinY = Math.sin(ry);
  const x1 = p.x * cosY + p.z * sinY;
  const z1 = -p.x * sinY + p.z * cosY;

  // Rotate around X (pitch)
  const cosX = Math.cos(rx);
  const sinX = Math.sin(rx);
  const y2 = p.y * cosX - z1 * sinX;
  const z2 = p.y * sinX + z1 * cosX;

  return { x: x1, y: y2, z: z2 };
}

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

export function InteractiveIconGlobe({
  items,
  radius = 106,
  className,
}: InteractiveIconGlobeProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [activeLabel, setActiveLabel] = useState<string | null>(null);

  const containerRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLButtonElement | null)[]>([]);

  // Mutable 3D points updated in-place for true omni-directional rotation
  const pointsRef = useRef<Vec3[]>([]);

  const physicsRef = useRef({
    dragging: false,
    moved: false,
    startX: 0,
    startY: 0,
    lastX: 0,
    lastY: 0,
    velX: 0.0025, // Subtle idle drift until user interacts
    velY: 0.004,
    pointerOffsetX: 0,
    pointerOffsetY: 0,
    pointerInside: false,
  });

  const initialPoints = useMemo(
    () => createFibonacciSphere(items.length, radius),
    [items.length, radius]
  );

  useEffect(() => {
    pointsRef.current = initialPoints.map((p) => ({ ...p }));
  }, [initialPoints]);

  // Single 60fps+ rAF loop writing directly to GPU transforms
  useEffect(() => {
    let rafId = 0;

    const renderFrame = () => {
      const state = physicsRef.current;
      const pts = pointsRef.current;

      if (!state.dragging) {
        // Gentle pointer-follow steering when hovering on desktop
        if (state.pointerInside) {
          const targetVelY = state.pointerOffsetX * 0.016;
          const targetVelX = -state.pointerOffsetY * 0.016;
          state.velY += (targetVelY - state.velY) * 0.08;
          state.velX += (targetVelX - state.velX) * 0.08;
        } else {
          // Smooth exponential friction after release
          state.velX *= 0.94;
          state.velY *= 0.94;
          if (Math.abs(state.velX) < 0.00005) state.velX = 0;
          if (Math.abs(state.velY) < 0.00005) state.velY = 0;
        }

        if (state.velX !== 0 || state.velY !== 0) {
          for (let i = 0; i < pts.length; i++) {
            pts[i] = rotatePoint(pts[i], state.velX, state.velY);
          }
        }
      }

      const focalLength = 280;

      for (let i = 0; i < pts.length; i++) {
        const el = itemRefs.current[i];
        const p = pts[i];
        if (!el || !p) continue;

        const depthNorm = p.z / radius; // [-1, 1]
        const perspective = focalLength / (focalLength - p.z);
        const screenX = p.x * perspective;
        const screenY = p.y * perspective;
        const scale = clamp(0.62 + (depthNorm + 1) * 0.23, 0.56, 1.1);
        const opacity = clamp(0.24 + (depthNorm + 1) * 0.4, 0.2, 1);
        const zIndex = Math.round((depthNorm + 1) * 25) + 1;

        el.style.transform = `translate3d(${screenX.toFixed(2)}px, ${screenY.toFixed(2)}px, 0) scale(${scale.toFixed(3)})`;
        el.style.opacity = opacity.toFixed(3);
        el.style.zIndex = String(zIndex);
        el.style.pointerEvents = depthNorm < -0.25 ? "none" : "auto";
      }

      rafId = requestAnimationFrame(renderFrame);
    };

    rafId = requestAnimationFrame(renderFrame);
    return () => cancelAnimationFrame(rafId);
  }, [radius]);

  const updatePointerOffset = (clientX: number, clientY: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    physicsRef.current.pointerOffsetX = clamp(
      (clientX - cx) / (rect.width / 2 || 1),
      -1,
      1
    );
    physicsRef.current.pointerOffsetY = clamp(
      (clientY - cy) / (rect.height / 2 || 1),
      -1,
      1
    );
  };

  const handlePointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    event.currentTarget.setPointerCapture(event.pointerId);
    const state = physicsRef.current;
    state.dragging = true;
    state.moved = false;
    state.startX = event.clientX;
    state.startY = event.clientY;
    state.lastX = event.clientX;
    state.lastY = event.clientY;
    state.velX = 0;
    state.velY = 0;
    setIsDragging(true);
  };

  const handlePointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    const state = physicsRef.current;

    if (event.pointerType === "mouse") {
      state.pointerInside = true;
      updatePointerOffset(event.clientX, event.clientY);
    }

    if (!state.dragging) return;

    const dx = event.clientX - state.lastX;
    const dy = event.clientY - state.lastY;

    if (Math.hypot(event.clientX - state.startX, event.clientY - state.startY) > 4) {
      state.moved = true;
    }

    state.lastX = event.clientX;
    state.lastY = event.clientY;

    const sensitivity = 0.007;
    const rotY = dx * sensitivity;
    const rotX = -dy * sensitivity;

    // Smooth velocity sampling so release inertia matches flick speed
    state.velY = state.velY * 0.4 + rotY * 0.6;
    state.velX = state.velX * 0.4 + rotX * 0.6;

    const pts = pointsRef.current;
    for (let i = 0; i < pts.length; i++) {
      pts[i] = rotatePoint(pts[i], rotX, rotY);
    }
  };

  const handlePointerUp = (event: ReactPointerEvent<HTMLDivElement>) => {
    const state = physicsRef.current;
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }

    // Tap/click impulse when user clicks without dragging
    if (state.dragging && !state.moved) {
      updatePointerOffset(event.clientX, event.clientY);
      state.velY = state.pointerOffsetX * 0.05;
      state.velX = -state.pointerOffsetY * 0.05;
    }

    state.dragging = false;
    setIsDragging(false);
  };

  const handlePointerLeave = () => {
    const state = physicsRef.current;
    state.pointerInside = false;
  };

  return (
    <div className={cn("flex flex-col items-center gap-2", className)}>
      <div
        ref={containerRef}
        aria-label="Interactive 3D skill globe. Drag or move pointer to rotate."
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onPointerLeave={handlePointerLeave}
        className={cn(
          "relative flex size-64 touch-none items-center justify-center rounded-full select-none sm:size-72",
          isDragging ? "cursor-grabbing" : "cursor-grab"
        )}
      >
        {items.map((item, index) => (
          <button
            key={item.id}
            type="button"
            ref={(el) => {
              itemRefs.current[index] = el;
            }}
            onClick={() => setActiveLabel(item.label)}
            onMouseEnter={() => setActiveLabel(item.label)}
            onMouseLeave={() => setActiveLabel(null)}
            aria-label={item.label}
            className="absolute flex size-10 items-center justify-center rounded-xl border border-border/70 bg-background/85 shadow-xs backdrop-blur-sm will-change-transform transition-colors duration-150 hover:border-primary/70 focus-visible:border-primary focus-visible:outline-none"
          >
            <img
              src={item.src}
              alt={item.label}
              draggable={false}
              className="size-5 object-contain"
            />
          </button>
        ))}
      </div>

      <span className="h-4 text-[11px] font-medium text-muted-foreground">
        {activeLabel ?? "Drag or move cursor to spin"}
      </span>
    </div>
  );
}