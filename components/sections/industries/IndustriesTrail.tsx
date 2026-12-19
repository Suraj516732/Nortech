"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Reveal } from "@/components/ui/Reveal";
import { Icon } from "@/components/ui/Icon";
import type { Industry } from "@/data/industries";

gsap.registerPlugin(ScrollTrigger);

type Anchor = { x: number; y: number };
type PhotoBox = { left: number; right: number; top: number; bottom: number; midX: number };

const RADIUS = 22;

function roundedPolyline(points: Anchor[], radius: number) {
  if (points.length < 2) return "";
  let d = `M ${points[0].x} ${points[0].y}`;

  for (let i = 1; i < points.length - 1; i++) {
    const prev = points[i - 1];
    const curr = points[i];
    const next = points[i + 1];
    const inLen = Math.hypot(curr.x - prev.x, curr.y - prev.y) || 1;
    const outLen = Math.hypot(next.x - curr.x, next.y - curr.y) || 1;
    const r = Math.min(radius, inLen * 0.4, outLen * 0.4);
    const inX = curr.x - ((curr.x - prev.x) / inLen) * r;
    const inY = curr.y - ((curr.y - prev.y) / inLen) * r;
    const outX = curr.x + ((next.x - curr.x) / outLen) * r;
    const outY = curr.y + ((next.y - curr.y) / outLen) * r;
    d += ` L ${inX} ${inY} Q ${curr.x} ${curr.y} ${outX} ${outY}`;
  }

  const last = points[points.length - 1];
  d += ` L ${last.x} ${last.y}`;
  return d;
}

function stepDesktop(photos: PhotoBox[]) {
  if (photos.length < 2) return { d: "", nodes: [] as Anchor[] };

  const points: Anchor[] = [];
  const nodes: Anchor[] = [];

  photos.forEach((photo, i) => {
    const top = { x: photo.midX, y: photo.top };
    const bottom = { x: photo.midX, y: photo.bottom };

    if (i === 0) {
      points.push(bottom);
      nodes.push(bottom);
      return;
    }

    const prev = photos[i - 1];
    const midY = (prev.bottom + photo.top) / 2;
    points.push({ x: prev.midX, y: midY });
    points.push({ x: photo.midX, y: midY });
    points.push(top);
    nodes.push(top);

    if (i < photos.length - 1) {
      points.push(bottom);
      nodes.push(bottom);
    }
  });

  return { d: roundedPolyline(points, RADIUS), nodes };
}

export function IndustriesTrail({ items }: { items: Industry[] }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const drawRef = useRef<SVGPathElement>(null);
  const tipRef = useRef<SVGCircleElement>(null);
  const [path, setPath] = useState("");
  const [nodes, setNodes] = useState<Anchor[]>([]);
  const [size, setSize] = useState({ w: 0, h: 0 });
  const [desktop, setDesktop] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const sync = () => setDesktop(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;

    const measure = () => {
      const box = wrap.getBoundingClientRect();
      const sections = [...wrap.querySelectorAll<HTMLElement>("[data-industry-section]")];
      const next: Anchor[] = [];

      if (desktop) {
        const photos: PhotoBox[] = [];
        sections.forEach((section) => {
          const photo = section.querySelector<HTMLElement>("[data-trail-anchor]");
          if (!photo) return;
          const photoBox = photo.getBoundingClientRect();
          photos.push({
            left: photoBox.left - box.left,
            right: photoBox.right - box.left,
            top: photoBox.top - box.top,
            bottom: photoBox.bottom - box.top,
            midX: photoBox.left + photoBox.width / 2 - box.left,
          });
        });
        const zig = stepDesktop(photos);
        setSize({ w: box.width, h: wrap.scrollHeight });
        setNodes(zig.nodes);
        setPath(zig.d);
        return;
      }

      sections.forEach((section) => {
        const sectionBox = section.getBoundingClientRect();
        next.push({
          x: 18,
          y: sectionBox.top + Math.min(36, sectionBox.height * 0.12) - box.top,
        });
      });

      setSize({ w: box.width, h: wrap.scrollHeight });
      setNodes(next);
      setPath(next.length < 2 ? "" : next.map((p, i) => `${i === 0 ? "M" : "L"} ${p.x} ${p.y}`).join(" "));
    };

    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(wrap);
    window.addEventListener("resize", measure);
    window.addEventListener("load", measure);
    const t1 = window.setTimeout(measure, 400);
    const t2 = window.setTimeout(measure, 1000);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
      window.removeEventListener("load", measure);
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [desktop, items.length]);

  useEffect(() => {
    const wrap = wrapRef.current;
    const draw = drawRef.current;
    const tip = tipRef.current;
    if (!wrap || !draw || !path) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const length = draw.getTotalLength();
    draw.style.strokeDasharray = `${length}`;
    draw.style.strokeDashoffset = reduce ? "0" : `${length}`;

    if (reduce) {
      if (tip) tip.setAttribute("opacity", "0");
      return;
    }

    const apply = (progress: number) => {
      const drawn = length * progress;
      draw.style.strokeDashoffset = `${length - drawn}`;
      if (!tip) return;
      if (progress <= 0.01) {
        tip.setAttribute("opacity", "0");
        return;
      }
      const pt = draw.getPointAtLength(drawn);
      tip.setAttribute("cx", String(pt.x));
      tip.setAttribute("cy", String(pt.y));
      tip.setAttribute("opacity", "1");
    };

    apply(0);

    const trigger = ScrollTrigger.create({
      trigger: wrap,
      start: "top 72%",
      end: "bottom 28%",
      scrub: 0.5,
      onUpdate: (self) => apply(self.progress),
      onRefresh: (self) => apply(self.progress),
    });

    ScrollTrigger.refresh();

    return () => {
      trigger.kill();
    };
  }, [path, desktop]);

  return (
    <div ref={wrapRef} className="relative">
      {path ? (
        <svg
          className="pointer-events-none absolute inset-0 z-[1] h-full w-full overflow-visible"
          viewBox={`0 0 ${size.w} ${size.h}`}
          width={size.w}
          height={size.h}
          aria-hidden="true"
        >
          <path d={path} fill="none" stroke="rgba(20,20,20,0.12)" strokeWidth={desktop ? 2 : 1.5} strokeLinecap="round" strokeLinejoin="round" />
          <path
            ref={drawRef}
            d={path}
            fill="none"
            stroke="#A21A1A"
            strokeWidth={desktop ? 2.25 : 1.75}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle ref={tipRef} cx={0} cy={0} r={desktop ? 6 : 4.5} fill="#A21A1A" opacity={0} />
        </svg>
      ) : null}

      {nodes.map((node, i) => (
        <span
          key={i}
          aria-hidden="true"
          className="pointer-events-none absolute z-[4] size-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-scarlet bg-white"
          style={{ left: node.x, top: node.y }}
        />
      ))}

      {items.map((industry, i) => {
        const reversed = i % 2 === 1;
        return (
          <section
            key={industry.id}
            id={industry.id}
            data-industry-section=""
            aria-labelledby={`${industry.id}-title`}
            className={`relative z-[2] scroll-mt-28 py-16 md:py-28 ${i > 0 ? "" : "pt-24 md:pt-32"}`}
          >
            <div className="container-x grid items-center gap-10 pl-8 md:grid-cols-2 md:gap-12 md:pl-[clamp(20px,4vw,48px)] lg:gap-20">
              <Reveal className={reversed ? "md:order-2" : "md:order-1"}>
                <div
                  data-trail-anchor=""
                  className="photo-overlay relative aspect-[4/3] overflow-hidden rounded-card bg-charcoal sm:aspect-[16/11]"
                >
                  {industry.image ? (
                    <Image
                      src={industry.image}
                      alt={industry.imageAlt}
                      fill
                      sizes="(min-width: 768px) 45vw, 100vw"
                      className="object-cover"
                      style={industry.imagePosition ? { objectPosition: industry.imagePosition } : undefined}
                    />
                  ) : null}
                </div>
              </Reveal>
              <div className={reversed ? "md:order-1" : "md:order-2"}>
                <Reveal>
                  <span className="grid size-11 place-items-center rounded-[10px] bg-scarlet text-white sm:size-16 sm:rounded-tile">
                    <Icon name={industry.id} className="size-5 sm:size-9" strokeWidth={1.3} />
                  </span>
                </Reveal>
                <Reveal index={1}>
                  <h2
                    id={`${industry.id}-title`}
                    className="mt-4 text-[26px] leading-tight font-bold sm:mt-6 sm:text-h2 sm:leading-[var(--text-h2--line-height)]"
                  >
                    {industry.title}
                  </h2>
                </Reveal>
                <Reveal index={2}>
                  <p className="mt-3 max-w-[50ch] text-[14px] leading-[1.5] text-charcoal/75 sm:mt-5 sm:text-lead">
                    {industry.description}
                  </p>
                </Reveal>
                <Reveal index={3}>
                  <p className="mt-6 text-[11px] font-semibold tracking-[0.14em] text-charcoal/70 uppercase sm:mt-8 sm:text-label">
                    Products used
                  </p>
                  <ul className="mt-2.5 flex flex-wrap gap-2 sm:mt-3 sm:gap-3">
                    {industry.products.map((product) => (
                      <li key={product.href}>
                        <Link
                          href={product.href}
                          className="inline-flex items-center gap-1.5 rounded-control border border-charcoal/20 px-3 py-1.5 text-[13px] font-semibold transition-colors hover:border-charcoal hover:bg-charcoal hover:text-white sm:gap-2 sm:px-4 sm:py-2.5 sm:text-[15px]"
                        >
                          {product.label}
                          <Icon name="arrow-right" className="size-3.5 sm:size-4" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </Reveal>
              </div>
            </div>
          </section>
        );
      })}
    </div>
  );
}
