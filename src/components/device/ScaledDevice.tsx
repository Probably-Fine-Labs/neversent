"use client";

import { useLayoutEffect, useEffect, useRef, useState, type Ref } from "react";
import { DEVICE_SPEC, type Project } from "@/lib/types";
import { DeviceView } from "./DeviceView";

const useIsoLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

/** Fits a DeviceView into the given box (device points × scale), tracking its real height. */
export function ScaledDevice({
  project,
  scale,
  deviceRef,
  onMaxScroll,
  className = "",
  radius = 0,
}: {
  project: Project;
  scale: number;
  deviceRef?: Ref<HTMLDivElement>;
  onMaxScroll?: (max: number) => void;
  className?: string;
  radius?: number;
}) {
  const spec = DEVICE_SPEC[project.device];
  const wrap = useRef<HTMLDivElement>(null);
  const [height, setHeight] = useState<number>(spec.height);

  useIsoLayoutEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const update = () => setHeight(el.offsetHeight);
    update();
    const observer = new ResizeObserver(update);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      className={className}
      style={{ width: spec.width * scale, height: height * scale, overflow: "hidden", borderRadius: radius }}
    >
      <div ref={wrap} style={{ width: spec.width, transform: `scale(${scale})`, transformOrigin: "0 0" }}>
        <DeviceView project={project} ref={deviceRef} onMaxScroll={onMaxScroll} />
      </div>
    </div>
  );
}
