"use client";

import { useRef, useEffect, useState } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useInView,
  AnimatePresence,
} from "framer-motion";
import {
  Zap,
  BarChart3,
  Shield,
  Smartphone,
  Users,
  Building2,
  Factory,
  Landmark,
  Wrench,
  ArrowRight,
  Menu,
  X,
  ChevronRight,
  Activity,
  Wifi,
  Eye,
  Bell,
  FileText,
  Download,
  Mail,
  Phone,
  MapPin,
  CheckCircle,
  Cloud,
  Monitor,
  Radio,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

const SITE = "https://dtechsolutions.in";

function FadeIn({
  children,
  delay = 0,
  direction = "up",
  className,
}: {
  children: React.ReactNode;
  delay?: number;
  direction?: "up" | "down" | "left" | "right";
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });
  const dirs = {
    up: { y: 30 },
    down: { y: -30 },
    left: { x: 30 },
    right: { x: -30 },
  };

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: 0, y: 0, ...dirs[direction] }}
      animate={isInView ? { opacity: 1, x: 0, y: 0 } : undefined}
      transition={{ duration: 0.5, delay, ease: [0.25, 0.1, 0.25, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function SectionLabel({
  children,
  light,
}: {
  children: React.ReactNode;
  light?: boolean;
}) {
  return (
    <span
      className={`inline-block text-[11px] font-semibold tracking-[0.15em] uppercase mb-4 ${
        light ? "text-amber-300" : "text-amber-600"
      }`}
    >
      {children}
    </span>
  );
}

// ─── Navbar ──────────────────────────────────────────────────────
function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", h);
    return () => window.removeEventListener("scroll", h);
  }, []);

  const links = [
    { label: "Home", href: "#" },
    { label: "About", href: "#about" },
    { label: "Services", href: "#services" },
    { label: "Products", href: "#products" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white border-b border-slate-200 shadow-sm"
          : "bg-slate-900/80 backdrop-blur-sm border-b border-white/10"
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        <a href="#" className="flex items-center gap-2">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`${SITE}/images/namee.png`}
            alt="D-Tech Solutions"
            className={`h-7 object-contain ${scrolled ? "brightness-0" : ""}`}
          />
        </a>

        <nav className="hidden md:flex items-center gap-1">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className={`px-3.5 py-2 text-[13px] font-medium transition-colors ${
                scrolled
                  ? "text-slate-600 hover:text-amber-700"
                  : "text-white/80 hover:text-white"
              }`}
            >
              {link.label}
            </a>
          ))}
          <Button
            size="sm"
            className="ml-4 bg-amber-600 hover:bg-amber-700 text-white shadow-sm shadow-amber-600/20"
          >
            Get App
          </Button>
        </nav>

        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className={`md:hidden p-2 ${scrolled ? "text-slate-700" : "text-white"}`}
        >
          {mobileOpen ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden bg-white border-b border-amber-100 overflow-hidden"
          >
            <div className="px-4 sm:px-6 py-3 flex flex-col gap-0.5">
              {links.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="px-3 py-2.5 text-sm text-slate-600 hover:text-amber-700 rounded-md hover:bg-amber-50"
                >
                  {link.label}
                </a>
              ))}
              <Button size="sm" className="mt-2 bg-amber-600 text-white w-full">
                Get App
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}

// ─── Hero (centered) ─────────────────────────────────────────────
function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section
      ref={ref}
      className="relative min-h-screen flex items-center overflow-hidden pt-16"
    >
      {/* Background image */}
      <div className="absolute inset-0">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/hero-bg.webp"
          alt=""
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-900/70 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/40 to-transparent" />
      </div>

      <motion.div
        style={{ y, opacity }}
        className="relative max-w-6xl mx-auto px-4 sm:px-6 w-full"
      >
        <div className="max-w-xl">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            <span className="inline-flex items-center gap-2 text-[12px] font-medium tracking-wide text-amber-300 uppercase">
              <span className="size-1.5 rounded-full bg-amber-400" />
              Smart Metering
              <span className="size-1.5 rounded-full bg-amber-400" />
              Management
              <span className="size-1.5 rounded-full bg-amber-400" />
              AMC Services
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.6,
              delay: 0.1,
              ease: [0.25, 0.1, 0.25, 1],
            }}
            className="mt-6 text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-tight leading-[1.15] text-white"
          >
            Smart Metering &<br />
            <span className="text-amber-400">Energy Management</span> Solutions
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-6 text-base sm:text-lg text-slate-300 leading-relaxed"
          >
            D-Tech Solutions provides installation and maintenance of prepaid &
            postpaid meters with 24×7 AMC support, live dashboard monitoring and
            reliable field service, offering a wide range of products and
            services.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="mt-10 flex flex-wrap gap-3"
          >
            <Button
              size="lg"
              className="gap-2 px-7 h-12 text-sm bg-amber-600 hover:bg-amber-700 text-white shadow-lg shadow-amber-600/30"
            >
              Explore Our Services <ArrowRight className="size-3.5" />
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="px-7 h-12 text-sm border-white/25 text-white hover:bg-white/10 bg-transparent"
            >
              Get a Quotation
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="mt-10 flex flex-wrap gap-2"
          >
            {["IS:13779", "Since 2017", "Prepaid", "Postpaid"].map((tag) => (
              <span
                key={tag}
                className="text-[11px] font-medium text-amber-200/80 bg-white/10 backdrop-blur-sm px-3 py-1 rounded-full border border-white/15"
              >
                {tag}
              </span>
            ))}
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}

// ─── Stats ───────────────────────────────────────────────────────
const stats = [
  {
    end: 9,
    prefix: "",
    suffix: "+",
    unit: "Years",
    sub: "Engineering Heritage",
  },
  { end: 2017, prefix: "", suffix: "", unit: "", sub: "Smart Metering Since" },
  { end: 70900, prefix: "", suffix: "+", unit: "", sub: "Active Homes" },
  { end: 1056, prefix: "₹", suffix: " Cr+", unit: "", sub: "Bills Managed" },
  { end: 1009, prefix: "", suffix: " MW", unit: "", sub: "Power Distributed" },
];

function CountUp({
  end,
  prefix = "",
  suffix = "",
  duration = 2,
}: {
  end: number;
  prefix?: string;
  suffix?: string;
  duration?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const startTime = performance.now();
    const step = (now: number) => {
      const progress = Math.min((now - startTime) / (duration * 1000), 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(eased * end);
      setCount(current);
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [inView, end, duration]);

  const formatted =
    end >= 1000 ? count.toLocaleString("en-IN") : count.toString();
  return (
    <span ref={ref}>
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
}

function Stats() {
  return (
    <section className="bg-white border-y border-slate-100">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6 sm:gap-10">
          {stats.map((s, i) => (
            <FadeIn key={s.sub} delay={i * 0.06} className="text-center">
              <div className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900">
                <CountUp end={s.end} prefix={s.prefix} suffix={s.suffix} />
                {s.unit && (
                  <span className="text-sm font-normal text-amber-600 ml-1">
                    {s.unit}
                  </span>
                )}
              </div>
              <div className="mt-1 text-[13px] text-slate-500">{s.sub}</div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Services — Vertical Scroll with Text Change ────────────────
const services = [
  {
    icon: Users,
    title: "Housing Societies & RWA",
    description:
      "Eliminates billing disputes. Smart metering for accurate billing in residential complexes and welfare associations.",
  },
  {
    icon: Building2,
    title: "Builders & Developers",
    description:
      "BIS-certified smart meters for residential and commercial projects with seamless integration.",
  },
  {
    icon: Factory,
    title: "Industries & Factories",
    description:
      "Three-phase metering, DG tracking and live energy monitoring for industrial-scale operations.",
  },
  {
    icon: Wrench,
    title: "Contractors & Integrators",
    description:
      "Reliable meters, reseller pricing, and comprehensive installation support for channel partners.",
  },
  {
    icon: Landmark,
    title: "Government & Utilities",
    description:
      "BIS/ISO certified smart metering solutions for large-scale government and utility deployments.",
  },
];

function Services() {
  const [activeIndex, setActiveIndex] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = Number(entry.target.getAttribute("data-index"));
            if (!isNaN(idx)) setActiveIndex(idx);
          }
        });
      },
      { root: null, rootMargin: "-40% 0px -40% 0px", threshold: 0 },
    );
    container
      .querySelectorAll("[data-index]")
      .forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="services" className="py-14 sm:py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <FadeIn>
          <SectionLabel>Who We Serve</SectionLabel>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
            Find Your Solutions
          </h2>
          <p className="mt-3 text-base text-slate-500 max-w-lg">
            Every sector has different needs. We have built specific solutions
            for each.
          </p>
        </FadeIn>

        <div className="mt-14 grid lg:grid-cols-2 gap-16">
          {/* Left — sticky text that changes */}
          <div className="hidden lg:block">
            <div className="sticky top-32">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeIndex}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.35, ease: [0.25, 0.1, 0.25, 1] }}
                >
                  <div className="size-14 rounded-2xl bg-amber-50 border border-amber-100 flex items-center justify-center mb-6">
                    {(() => {
                      const Icon = services[activeIndex].icon;
                      return <Icon className="size-6 text-amber-600" />;
                    })()}
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900 mb-3">
                    {services[activeIndex].title}
                  </h3>
                  <p className="text-base text-slate-500 leading-relaxed max-w-sm">
                    {services[activeIndex].description}
                  </p>
                  <Button className="mt-6 gap-2 bg-amber-600 hover:bg-amber-700 text-white shadow-sm shadow-amber-600/20">
                    Learn More <ArrowRight className="size-3.5" />
                  </Button>
                </motion.div>
              </AnimatePresence>

              <div className="flex gap-1.5 mt-10">
                {services.map((_, i) => (
                  <div
                    key={i}
                    className={`h-1 rounded-full transition-all duration-300 ${
                      i === activeIndex
                        ? "w-8 bg-amber-600"
                        : "w-3 bg-amber-200"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Right — scrolling cards */}
          <div ref={containerRef} className="space-y-4">
            {services.map((s, i) => (
              <div
                key={s.title}
                data-index={i}
                className={`p-5 rounded-2xl border transition-all duration-300 cursor-default ${
                  i === activeIndex
                    ? "border-amber-200 bg-amber-50/60 shadow-sm shadow-amber-600/5"
                    : "border-slate-200 bg-white hover:border-slate-300"
                }`}
              >
                <div className="flex items-start gap-4">
                  <div
                    className={`size-10 rounded-xl flex items-center justify-center flex-shrink-0 transition-all duration-300 ${
                      i === activeIndex
                        ? "bg-amber-600 text-white shadow-sm shadow-amber-600/30"
                        : "bg-slate-100 text-slate-400"
                    }`}
                  >
                    <s.icon className="size-4" />
                  </div>
                  <div>
                    <h3
                      className={`text-[15px] font-semibold transition-colors ${i === activeIndex ? "text-amber-900" : "text-slate-900"}`}
                    >
                      {s.title}
                    </h3>
                    <p className="text-[13px] text-slate-500 leading-relaxed mt-1">
                      {s.description}
                    </p>
                    <span className="lg:hidden inline-flex items-center gap-1 mt-3 text-[13px] font-medium text-amber-600">
                      Learn More <ChevronRight className="size-3.5" />
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Animated Line Chart ─────────────────────────────────────────
const chartData = [
  { hour: "00h", value: 12 },
  { hour: "04h", value: 8 },
  { hour: "08h", value: 15 },
  { hour: "12h", value: 28 },
  { hour: "16h", value: 45 },
  { hour: "18h", value: 58 },
  { hour: "20h", value: 42 },
  { hour: "22h", value: 35 },
  { hour: "24h", value: 30 },
];

function AnimatedChart() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "-80px" });
  const [currentValue, setCurrentValue] = useState(204.6);

  useEffect(() => {
    if (!inView) return;
    const interval = setInterval(() => {
      setCurrentValue((v) => {
        const delta = (Math.random() - 0.5) * 2;
        return Math.round((v + delta) * 10) / 10;
      });
    }, 2000);
    return () => clearInterval(interval);
  }, [inView]);

  const W = 400,
    H = 200,
    PX = 40,
    PY = 20;
  const plotW = W - PX * 2,
    plotH = H - PY * 2;
  const maxVal = 65;

  const points = chartData.map((d, i) => ({
    x: PX + (i / (chartData.length - 1)) * plotW,
    y: PY + plotH - (d.value / maxVal) * plotH,
  }));

  const linePath = points
    .map((p, i) => {
      if (i === 0) return `M ${p.x} ${p.y}`;
      const prev = points[i - 1];
      const cpx1 = prev.x + (p.x - prev.x) * 0.4;
      const cpx2 = p.x - (p.x - prev.x) * 0.4;
      return `C ${cpx1} ${prev.y}, ${cpx2} ${p.y}, ${p.x} ${p.y}`;
    })
    .join(" ");

  const areaPath = `${linePath} L ${points[points.length - 1].x} ${PY + plotH} L ${points[0].x} ${PY + plotH} Z`;

  const yTicks = [0, 15, 30, 45, 60];

  return (
    <div ref={ref} className="rounded-xl border border-amber-100 bg-white p-4">
      <div className="flex items-center justify-between mb-3">
        <div>
          <div className="text-[10px] uppercase tracking-wider text-slate-400 font-medium">
            Live Consumption · Meter DT-TP-05
          </div>
          <div className="text-2xl font-bold text-slate-900 mt-0.5">
            <motion.span
              key={currentValue}
              initial={{ opacity: 0, y: -5 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
            >
              {currentValue}
            </motion.span>
            <span className="text-sm font-normal text-slate-400 ml-1">kWh</span>
          </div>
        </div>
        <div className="flex items-center gap-1.5 text-[11px] text-green-600 bg-green-50 px-2 py-1 rounded-full">
          <span className="size-1.5 rounded-full bg-green-500 animate-pulse" />
          LIVE
        </div>
      </div>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="w-full"
        style={{ overflow: "visible" }}
      >
        {yTicks.map((tick) => {
          const y = PY + plotH - (tick / maxVal) * plotH;
          return (
            <g key={tick}>
              <line
                x1={PX}
                y1={y}
                x2={W - PX}
                y2={y}
                stroke="#e2e8f0"
                strokeWidth={0.5}
                strokeDasharray="4 3"
              />
              <text
                x={PX - 8}
                y={y + 3}
                textAnchor="end"
                fontSize={9}
                fill="#94a3b8"
              >
                {tick}
              </text>
            </g>
          );
        })}
        <defs>
          <linearGradient id="chart-gradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#f59e0b" stopOpacity={0.15} />
            <stop offset="100%" stopColor="#f59e0b" stopOpacity={0} />
          </linearGradient>
        </defs>
        {inView && (
          <>
            <motion.path
              d={areaPath}
              fill="url(#chart-gradient)"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1.5, delay: 0.8 }}
            />
            <motion.path
              d={linePath}
              fill="none"
              stroke="#f59e0b"
              strokeWidth={2.5}
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.5, ease: "easeInOut" }}
            />
            {points.map((p, i) => (
              <motion.circle
                key={i}
                cx={p.x}
                cy={p.y}
                r={3.5}
                fill="white"
                stroke="#f59e0b"
                strokeWidth={2}
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.3, delay: 0.2 + i * 0.15 }}
              />
            ))}
          </>
        )}
        {chartData.map((d, i) => (
          <text
            key={d.hour}
            x={PX + (i / (chartData.length - 1)) * plotW}
            y={H - 2}
            textAnchor="middle"
            fontSize={9}
            fill="#94a3b8"
          >
            {d.hour}
          </text>
        ))}
      </svg>
    </div>
  );
}

// ─── Animated Dashboard Diagram ──────────────────────────────────
function AnimatedDiagram() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  const items = [
    { label: "Smart Meters", icon: Zap },
    { label: "GPRS Modem", icon: Radio },
    { label: "Consumer Mobile", icon: Smartphone },
    { label: "Web Access", icon: Monitor },
  ];

  return (
    <div
      ref={ref}
      className="rounded-xl border border-amber-100 bg-gradient-to-br from-slate-50 to-amber-50/30 p-5"
    >
      <div className="relative min-h-[280px]">
        {/* SVG wires with animated dots */}
        <svg
          className="absolute inset-0 w-full h-full pointer-events-none"
          viewBox="0 0 400 280"
          preserveAspectRatio="xMidYMid meet"
          fill="none"
        >
          <defs>
            {/* Smart Meters → Cloud */}
            <path id="wire-tl" d="M95,75 L175,130" />
            {/* GPRS Modem → Cloud (data transmission) */}
            <path id="wire-bl" d="M95,200 L175,150" />
            {/* Cloud → Consumer Mobile */}
            <path id="wire-tr" d="M225,130 L305,75" />
            {/* Cloud → Web Access */}
            <path id="wire-br" d="M225,150 L305,200" />
          </defs>
          {["tl", "bl", "tr", "br"].map((id, i) => (
            <g key={id}>
              <motion.use
                href={`#wire-${id}`}
                stroke="#d97706"
                strokeWidth="2"
                initial={{ opacity: 0 }}
                animate={inView ? { opacity: 0.5 } : { opacity: 0 }}
                transition={{ duration: 0.5, delay: 0.4 + i * 0.1 }}
              />
              {[0, 1].map((d) => (
                <motion.circle
                  key={d}
                  r="4"
                  fill="#b45309"
                  initial={{ opacity: 0 }}
                  animate={inView ? { opacity: [0, 0.9, 0.9, 0] } : { opacity: 0 }}
                  transition={{ duration: 2.2, repeat: Infinity, delay: 0.8 + i * 0.2 + d * 1.1, ease: "linear" }}
                >
                  <animateMotion dur="2.2s" repeatCount="indefinite" begin={`${0.8 + i * 0.2 + d * 1.1}s`}>
                    <mpath href={`#wire-${id}`} />
                  </animateMotion>
                </motion.circle>
              ))}
            </g>
          ))}
        </svg>

        {/* Grid layout for icons */}
        <div className="relative z-10 grid grid-cols-3 gap-3 items-center min-h-[280px]">
          <div className="flex flex-col items-center gap-10">
            {items.slice(0, 2).map((item, i) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, x: -30 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.15 }}
                className="flex flex-col items-center gap-1"
              >
                <div className="size-14 rounded-xl bg-white border border-amber-100 shadow-sm flex items-center justify-center">
                  <item.icon className="size-6 text-slate-700" />
                </div>
                <span className="text-[10px] font-medium text-slate-600 text-center leading-tight">
                  {item.label}
                </span>
              </motion.div>
            ))}
          </div>
          <div className="flex flex-col items-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.5 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-col items-center gap-3"
            >
              <div className="size-16 rounded-2xl bg-amber-600 shadow-lg shadow-amber-600/20 flex items-center justify-center">
                <Cloud className="size-8 text-white" />
              </div>
              <span className="text-xs font-semibold text-amber-700 text-center leading-tight">
                D-TECH Cloud
              </span>
            </motion.div>
          </div>
          <div className="flex flex-col items-center gap-10">
            {items.slice(2, 4).map((item, i) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, x: 30 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.45 + i * 0.15 }}
                className="flex flex-col items-center gap-1"
              >
                <div className="size-14 rounded-xl bg-white border border-amber-100 shadow-sm flex items-center justify-center">
                  <item.icon className="size-6 text-slate-700" />
                </div>
                <span className="text-[10px] font-medium text-slate-600 text-center leading-tight">
                  {item.label}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
      <motion.div
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : {}}
        transition={{ delay: 0.7 }}
        className="mt-3 flex justify-center"
      >
        <div className="flex items-center gap-1 text-[10px] text-amber-500 bg-amber-50 px-3 py-1 rounded-full">
          <motion.span
            animate={inView ? { opacity: [0.4, 1, 0.4] } : {}}
            transition={{ duration: 2, repeat: Infinity }}
          >
            ● Real-time data flow active
          </motion.span>
        </div>
      </motion.div>
    </div>
  );
}

// ─── Features ────────────────────────────────────────────────────
function Features() {
  return (
    <section
      id="about"
      className="py-14 sm:py-24 bg-gradient-to-b from-amber-50/50 to-white"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <FadeIn>
          <SectionLabel>Why D-Tech?</SectionLabel>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
            Benefits Of Smart Metering
          </h2>
          <p className="mt-3 text-base text-slate-500 max-w-lg">
            Intelligent energy management with reliable monitoring, automation
            and seamless connectivity.
          </p>
        </FadeIn>

        <div className="mt-14 grid lg:grid-cols-2 gap-6">
          <FadeIn delay={0.1}>
            <div className="h-full p-5 sm:p-8 rounded-2xl border border-amber-100 bg-white shadow-sm">
              <div className="size-10 rounded-xl bg-amber-50 flex items-center justify-center mb-5">
                <Activity className="size-5 text-amber-600" />
              </div>
              <h3 className="text-lg font-semibold text-slate-900 mb-2">
                Real-Time Smart Dashboard
              </h3>
              <p className="text-[13px] text-slate-500 leading-relaxed mb-6">
                Monitor every smart meter in real time through a centralized
                dashboard with live consumption, balance, recharge history,
                alerts and complete customer insights.
              </p>
              <div className="space-y-2 mb-6">
                {[
                  "Live Consumption Tracking",
                  "Instant Low Balance Alerts",
                  "Consumer Management",
                ].map((t) => (
                  <div
                    key={t}
                    className="flex items-center gap-2 text-[13px] text-slate-600"
                  >
                    <CheckCircle className="size-3.5 text-amber-500 flex-shrink-0" />
                    {t}
                  </div>
                ))}
              </div>
              <AnimatedDiagram />
            </div>
          </FadeIn>

          <FadeIn delay={0.15}>
            <div className="h-full p-5 sm:p-8 rounded-2xl border border-amber-100 bg-white shadow-sm">
              <div className="size-10 rounded-xl bg-amber-50 flex items-center justify-center mb-5">
                <BarChart3 className="size-5 text-amber-600" />
              </div>
              <h3 className="text-lg font-semibold text-slate-900 mb-2">
                Advanced Reports & Analytics
              </h3>
              <p className="text-[13px] text-slate-500 leading-relaxed mb-6">
                Daily, weekly, monthly, and yearly reports with comprehensive
                analytics. Export in Excel and PDF.
              </p>
              <div className="space-y-2 mb-6">
                {[
                  "Energy Reports",
                  "Recharge Reports",
                  "Excel & PDF Export",
                ].map((t) => (
                  <div
                    key={t}
                    className="flex items-center gap-2 text-[13px] text-slate-600"
                  >
                    <CheckCircle className="size-3.5 text-amber-500 flex-shrink-0" />
                    {t}
                  </div>
                ))}
              </div>
              <AnimatedChart />
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}

// ─── Process ─────────────────────────────────────────────────────
const steps = [
  {
    num: "01",
    title: "Meter Installation",
    desc: "Our experienced team installs smart meter on site with proper tools.",
    icon: Wrench,
  },
  {
    num: "02",
    title: "Electricity Consumption",
    desc: "Meter measures power consumed in homes, offices or industries.",
    icon: Zap,
  },
  {
    num: "03",
    title: "Data Transmission",
    desc: "Meter sends real time data to our modem through Internet.",
    icon: Wifi,
  },
  {
    num: "04",
    title: "Server Dashboard",
    desc: "Data reaches the server for monitoring, billing, and analytics.",
    icon: BarChart3,
  },
  {
    num: "05",
    title: "Smart Mobile App",
    desc: "Residents access bills anytime on iOS and Android.",
    icon: Smartphone,
  },
  {
    num: "06",
    title: "AMC & Support",
    desc: "Round-the-clock maintenance to keep meters running smoothly.",
    icon: Shield,
  },
];

function Process() {
  return (
    <section className="py-14 sm:py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <FadeIn>
          <SectionLabel>Knowledge Hub</SectionLabel>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
            How Smart Metering System Works?
          </h2>
        </FadeIn>

        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {steps.map((step, i) => (
            <FadeIn key={step.num} delay={i * 0.06}>
              <div className="relative p-6 rounded-2xl border border-slate-200 bg-white hover:border-amber-200 hover:shadow-md hover:shadow-amber-600/5 transition-all duration-300 group">
                <span className="absolute top-5 right-6 text-[40px] font-bold text-amber-100 leading-none select-none group-hover:text-amber-200 transition-colors">
                  {step.num}
                </span>
                <div className="size-9 rounded-lg bg-amber-50 flex items-center justify-center mb-4 relative group-hover:bg-amber-100 transition-colors">
                  <step.icon className="size-4 text-amber-600" />
                </div>
                <h3 className="text-[15px] font-semibold text-slate-900 mb-1.5 relative">
                  {step.title}
                </h3>
                <p className="text-[13px] text-slate-500 leading-relaxed relative">
                  {step.desc}
                </p>
              </div>
            </FadeIn>
          ))}
        </div>

        {/* How Smart Meter Works — with video */}
        <FadeIn className="mt-14">
          <div className="rounded-2xl border border-amber-100 bg-gradient-to-br from-amber-50/50 to-white overflow-hidden shadow-sm">
            <div className="grid lg:grid-cols-2">
              <div className="p-5 sm:p-10">
                <span className="inline-block text-[11px] font-semibold tracking-[0.15em] uppercase text-amber-600 mb-3">
                  10+ Years of Trusted Service
                </span>
                <h3 className="text-xl sm:text-2xl font-bold text-slate-900 mb-3">
                  How Smart Meter Works?
                </h3>
                <p className="text-[14px] text-slate-500 leading-relaxed mb-8">
                  Our smart meter captures real-time electricity usage, sends
                  secure data to the cloud, and helps you monitor, manage, and
                  control your consumption through a simple dashboard.
                </p>
                <div className="space-y-4">
                  {[
                    {
                      icon: Activity,
                      title: "Measures Usage",
                      desc: "Accurately reads your electricity consumption in real time.",
                    },
                    {
                      icon: Shield,
                      title: "Sends Data Securely",
                      desc: "Encrypted data transmission to cloud servers.",
                    },
                    {
                      icon: Eye,
                      title: "View & Manage",
                      desc: "Dashboard and app access for full control.",
                    },
                  ].map((item) => (
                    <div key={item.title} className="flex items-start gap-3">
                      <div className="size-9 rounded-lg bg-amber-50 border border-amber-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <item.icon className="size-4 text-amber-600" />
                      </div>
                      <div>
                        <div className="text-[14px] font-semibold text-slate-900">
                          {item.title}
                        </div>
                        <div className="text-[12px] text-slate-400 mt-0.5">
                          {item.desc}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="relative bg-slate-900 flex items-center justify-center min-h-[300px]">
                {/* eslint-disable-next-line jsx-a11y/media-has-caption */}
                <video
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="w-full h-full object-cover"
                >
                  <source src={`${SITE}/videos/how.mp4`} type="video/mp4" />
                </video>
              </div>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

// ─── Showcase — Vertical Scroll with Image Change ────────────────
const slides = [
  {
    num: "01",
    tag: "SMART METERING",
    title: "Power Smarter. Live Better.",
    desc: "Intelligent energy meters designed for accurate, reliable electricity monitoring.",
    img: `${SITE}/images/slide-1.png`,
  },
  {
    num: "02",
    tag: "REAL-TIME INSIGHTS",
    title: "Your Energy. Under Control.",
    desc: "Monitor electricity consumption through a seamless digital dashboard.",
    img: `${SITE}/images/slide-2.png`,
  },
  {
    num: "03",
    tag: "ENGINEERED TO PERFORM",
    title: "Precision in Every Connection.",
    desc: "Dependable metering technology made for modern energy infrastructure.",
    img: `${SITE}/images/slide-3.png`,
  },
  {
    num: "04",
    tag: "CONNECTED ENERGY",
    title: "Every Reading. Every Second.",
    desc: "Bring connected devices and energy data together in one intelligent ecosystem.",
    img: `${SITE}/images/slide-4.png`,
  },
  {
    num: "05",
    tag: "BUILT FOR THE FUTURE",
    title: "Technology That Moves Us Forward.",
    desc: "Thoughtful engineering for smarter energy distribution and management.",
    img: `${SITE}/images/slide-5.png`,
  },
  {
    num: "06",
    tag: "D-TECH SOLUTIONS",
    title: "A Smarter Way to Power Tomorrow.",
    desc: "Explore innovative solutions for a more connected and efficient energy future.",
    img: `${SITE}/images/slide-6.png`,
  },
];

function Showcase() {
  const [activeSlide, setActiveSlide] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = Number(entry.target.getAttribute("data-slide"));
            if (!isNaN(idx)) setActiveSlide(idx);
          }
        });
      },
      { root: null, rootMargin: "-35% 0px -35% 0px", threshold: 0 },
    );
    container
      .querySelectorAll("[data-slide]")
      .forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="products" className="py-14 sm:py-24 bg-slate-900 text-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <FadeIn>
          <SectionLabel light>Our Solutions</SectionLabel>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
            Designed to Belong.{" "}
            <span className="text-amber-400">
              A Seamless Fit for Your Setup.
            </span>
          </h2>
          <p className="mt-3 text-base text-slate-400 max-w-xl">
            Discover intelligent energy solutions engineered for modern spaces.
            Minimal in form, seamless in operation, and designed for the way we
            power our world.
          </p>
        </FadeIn>

        <div className="mt-14 grid lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Left — sticky image */}
          <div className="hidden lg:block">
            <div className="sticky top-28">
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-slate-800 border border-slate-700">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={activeSlide}
                    src={slides[activeSlide].img}
                    alt={slides[activeSlide].title}
                    initial={{ opacity: 0, scale: 1.05 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                </AnimatePresence>
              </div>
              <div className="mt-5 flex items-center justify-between">
                <div className="flex gap-1.5">
                  {slides.map((_, i) => (
                    <div
                      key={i}
                      className={`h-1 rounded-full transition-all duration-300 ${
                        i === activeSlide
                          ? "w-8 bg-amber-400"
                          : "w-3 bg-slate-700"
                      }`}
                    />
                  ))}
                </div>
                <span className="text-[13px] text-slate-500 font-mono">
                  {String(activeSlide + 1).padStart(2, "0")} /{" "}
                  {String(slides.length).padStart(2, "0")}
                </span>
              </div>
            </div>
          </div>

          {/* Right — scrolling cards */}
          <div ref={containerRef} className="space-y-4">
            {slides.map((slide, i) => (
              <div
                key={slide.num}
                data-slide={i}
                className={`rounded-2xl border p-5 transition-all duration-300 ${
                  i === activeSlide
                    ? "border-amber-500/30 bg-amber-500/10"
                    : "border-slate-700/50 bg-slate-800/30 hover:border-slate-600"
                }`}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={slide.img}
                  alt={slide.title}
                  className="lg:hidden w-full aspect-[16/9] object-cover rounded-xl mb-4"
                />
                <div
                  className={`text-[11px] font-medium tracking-widest mb-2 transition-colors ${i === activeSlide ? "text-amber-400" : "text-slate-500"}`}
                >
                  {slide.num} / {slide.tag}
                </div>
                <h3 className="text-lg font-bold text-white mb-1.5">
                  {slide.title}
                </h3>
                <p className="text-[13px] text-slate-400 leading-relaxed">
                  {slide.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Trusted By ──────────────────────────────────────────────────
const partners = [
  { file: "bo", name: "BO Group" },
  { file: "emb", name: "Embark" },
  { file: "neo", name: "Neoloric" },
  { file: "pars", name: "Parswadin" },
  { file: "shri", name: "SHRI" },
  { file: "ak", name: "AK Group" },
  { file: "a", name: "Ferrous" },
  { file: "ass", name: "Assotech" },
  { file: "russ", name: "Rushabh" },
  { file: "nim", name: "Nimbus" },
  { file: "imp", name: "Imperia" },
  { file: "ans", name: "Ansal" },
];

function TrustedBy() {
  return (
    <section className="py-20 bg-gradient-to-b from-slate-50 to-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <FadeIn>
          <div className="text-center mb-12">
            <SectionLabel>Our Partners</SectionLabel>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
              Trusted by Industry Leaders
            </h2>
          </div>
        </FadeIn>

        <div className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-6 gap-x-5 gap-y-6">
          {partners.map((p, i) => (
            <motion.div
              key={p.file}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-30px" }}
              transition={{ duration: 0.35, delay: i * 0.04 }}
              whileHover={{ y: -6, transition: { duration: 0.2 } }}
              className="group flex flex-col items-center"
            >
              <div className="w-full aspect-[3/2] rounded-xl bg-white border border-slate-200 shadow-sm flex items-center justify-center p-5 group-hover:border-amber-200 group-hover:shadow-md group-hover:shadow-amber-100/50 transition-all duration-300">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={`${SITE}/images/${p.file}.png`}
                  alt={p.name}
                  className="max-h-14 max-w-[90%] object-contain opacity-80 group-hover:opacity-100 transition-all duration-300"
                  loading="eager"
                />
              </div>
              <span className="mt-2 text-[11px] font-medium text-slate-400 group-hover:text-amber-600 transition-colors duration-300">
                {p.name}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── CTA ─────────────────────────────────────────────────────────
function CTA() {
  return (
    <section className="py-14 sm:py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <FadeIn>
          <div className="relative rounded-2xl sm:rounded-3xl bg-gradient-to-br from-amber-600 via-amber-700 to-amber-800 p-6 sm:p-14 lg:p-16 text-center overflow-hidden">
            <div className="absolute inset-0 opacity-10">
              <div
                className="w-full h-full"
                style={{
                  backgroundImage:
                    "radial-gradient(circle at 1px 1px, rgba(255,255,255,0.3) 1px, transparent 0)",
                  backgroundSize: "32px 32px",
                }}
              />
            </div>
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[300px] bg-white/5 rounded-full blur-[80px]" />
            <div className="relative">
              <span className="inline-block text-[11px] font-semibold tracking-[0.15em] uppercase text-amber-200 mb-4">
                For Existing Installations
              </span>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white tracking-tight">
                Already Purchased Meters?
              </h2>
              <p className="mt-1 text-2xl sm:text-3xl lg:text-4xl font-bold text-amber-200/70 tracking-tight">
                We Will Maintain Them.
              </p>
              <p className="mt-5 text-[14px] text-amber-100/70 max-w-xl mx-auto leading-relaxed">
                AMC & calibration services available for third-party installed
                smart energy meters.
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-3">
                <Button
                  size="lg"
                  className="gap-2 px-7 h-12 text-sm bg-white text-amber-700 hover:bg-amber-50 shadow-lg shadow-amber-900/30"
                >
                  Explore AMC Services <ArrowRight className="size-3.5" />
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  className="px-7 h-12 text-sm border-white/30 text-white hover:bg-white/10 bg-transparent"
                >
                  Contact Us
                </Button>
              </div>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

// ─── Footer ──────────────────────────────────────────────────────
function Footer() {
  return (
    <footer id="contact" className="bg-slate-950 text-white pt-16 pb-6">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-8 pb-10">
          <div className="col-span-2">
            <div className="flex items-center gap-2 mb-3">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={`${SITE}/images/namee.png`}
                alt="D-Tech Solutions"
                className="h-6 object-contain brightness-0 invert"
              />
            </div>
            <p className="text-[13px] text-slate-400 leading-relaxed max-w-xs">
              Smart Metering Solutions for India.
              <br />
              Supply &bull; Install &bull; Software &bull; AMC
            </p>
            <div className="mt-4 flex gap-2">
              <a
                href="https://wa.me/918569967008?text=Hi%20I%20want%20a%20quotation"
                className="size-9 rounded-lg bg-amber-600/10 border border-amber-500/20 flex items-center justify-center hover:bg-amber-600/20 transition-colors"
              >
                <Phone className="size-3.5 text-amber-400" />
              </a>
              <a
                href="mailto:support@dtechsolutions.in"
                className="size-9 rounded-lg bg-amber-600/10 border border-amber-500/20 flex items-center justify-center hover:bg-amber-600/20 transition-colors"
              >
                <Mail className="size-3.5 text-amber-400" />
              </a>
              <a
                href="#contact"
                className="size-9 rounded-lg bg-amber-600/10 border border-amber-500/20 flex items-center justify-center hover:bg-amber-600/20 transition-colors"
              >
                <MapPin className="size-3.5 text-amber-400" />
              </a>
            </div>
          </div>

          {[
            {
              title: "Products",
              links: [
                { label: "Smart Meters", href: "#" },
                { label: "Energy Dashboard", href: "#" },
                { label: "IoT Monitoring", href: "#" },
                { label: "Mobile App", href: "#" },
              ],
            },
            {
              title: "Company",
              links: [
                { label: "About Us", href: "#about" },
                { label: "Our Team", href: "#" },
                { label: "Our Clients", href: "#" },
                { label: "Contact", href: "#contact" },
              ],
            },
            {
              title: "Resources",
              links: [
                { label: "Documentation", href: "#" },
                { label: "Learn More", href: "#" },
                { label: "Support", href: "#contact" },
                { label: "FAQ", href: "#" },
              ],
            },
          ].map((col) => (
            <div key={col.title}>
              <h4 className="text-[13px] font-semibold mb-3 text-amber-300/80">
                {col.title}
              </h4>
              <ul className="space-y-2">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-[13px] text-slate-400 hover:text-amber-300 transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <Separator className="bg-slate-800" />

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-[11px] text-slate-600">
            &copy; 2026 D-Tech Solutions. All Rights Reserved.
          </p>
          <div className="flex gap-5">
            {[
              { label: "About", href: "#about" },
              { label: "Privacy", href: "#" },
              { label: "Support", href: "#contact" },
            ].map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-[11px] text-slate-600 hover:text-amber-300 transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

// ─── Homepage ────────────────────────────────────────────────────
export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <Stats />
      <Services />
      <Features />
      <Process />
      <Showcase />
      <TrustedBy />
      <CTA />
      <Footer />
    </>
  );
}
