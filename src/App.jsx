import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Lenis from "@studio-freight/lenis";

export default function App() {
  const [text, setText] = useState("");
  const [dark, setDark] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [inView, setInView] = useState(false);
  const [timelineView, setTimelineView] = useState(false);

  const fullText = "Xin chào mọi người. Mình là Vinh.";

  const avatarRef = useRef(null);
  const skillRef = useRef(null);
  const timelineRef = useRef(null);

  const avatarUrl = "https://res.cloudinary.com/djxnqjlvk/image/upload/f_auto,q_auto/avatar_ng0eom";

  // ================= SKILLS =================
  const skills = [
    { name: "JavaScript", value: 90, icon: "🟨" },
    { name: "React", value: 88, icon: "⚛️" },
    { name: "Java", value: 80, icon: "☕" },
    { name: "C++", value: 75, icon: "💻" },
    { name: "CSS", value: 92, icon: "🎨" },
  ];

  // ================= TIMELINE =================
  const timeline = [
    { year: "2019-2021", title: "Bắt đầu học lập trình", desc: "Tốt nghiệp CNTT CĐ Lý Tự Trọng TPHCM" },
    { year: "2021-2022", title: "Thực tập và làm việc ", desc: "CTY TNHH MTV INAMSOFT TPHCM" },
    { year: "2022-2023", title: "React Developer & Node JS", desc: "Discord JS, state management" },
    { year: "2024-2025", title: "Nhân viên IT", desc: "CTY TNHH GIAN LUCKY Phước Đông TN" },
    { year: "2025 - Now", title: "Tình nguyện thực hiện nghĩa vụ quân sự", desc: "Chiến sĩ Thông tin Trung đoàn BB174 Bộ CHQS Tỉnh Tây Ninh" },
  ];

  // ================= TYPING =================
  useEffect(() => {
    let i = 0;
    function type() {
      setText(fullText.slice(0, i));
      i++;
      if (i <= fullText.length) setTimeout(type, 60);
    }
    type();
  }, []);

  // ================= LENIS =================
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.4,
      smooth: true,
      lerp: 0.08,
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);
  }, []);

  // ================= DARK MODE =================
  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  // ================= SKILL OBSERVER =================
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => entry.isIntersecting && setInView(true),
      { threshold: 0.3 }
    );
    if (skillRef.current) observer.observe(skillRef.current);
    return () => observer.disconnect();
  }, []);

  // ================= TIMELINE OBSERVER =================
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => entry.isIntersecting && setTimelineView(true),
      { threshold: 0.2 }
    );
    if (timelineRef.current) observer.observe(timelineRef.current);
    return () => observer.disconnect();
  }, []);

  // ================= AVATAR 3D =================
  const handleMouseMove = (e) => {
    const rect = avatarRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const rotateX = -(y - rect.height / 2) / 10;
    const rotateY = (x - rect.width / 2) / 10;

    avatarRef.current.style.transform = `
      perspective(700px)
      rotateX(${rotateX}deg)
      rotateY(${rotateY}deg)
      scale(1.05)
    `;
  };

  const resetTilt = () => {
    avatarRef.current.style.transform =
      "perspective(700px) rotateX(0) rotateY(0) scale(1)";
  };

  return (
    <div className="bg-[#f5f5f7] dark:bg-black text-black dark:text-white min-h-screen">

      {/* DARK MODE */}
      <button
        onClick={() => setDark(!dark)}
        className="fixed top-5 right-5 z-50 px-4 py-2 rounded-full bg-black/10 dark:bg-white/10 backdrop-blur"
      >
        {dark ? "☀️" : "🌙"}
      </button>

      {/* ================= HERO ================= */}
      <section className="h-screen flex flex-col items-center justify-center text-center">

        <div className="relative mb-6 group">
          <div className="absolute inset-0 rounded-full blur-2xl opacity-40 bg-gradient-to-r from-blue-500 to-purple-500" />
          <div className="absolute inset-0 rounded-full p-[3px] bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 animate-spin-slow" />

          <motion.img
            ref={avatarRef}
            src={avatarUrl}
            onClick={() => setShowModal(true)}
            onMouseMove={handleMouseMove}
            onMouseLeave={resetTilt}
            whileHover={{ scale: 1.08 }}
            className="relative w-32 h-32 rounded-full object-cover z-10 cursor-pointer"
          />
        </div>

        <h2 className="text-xl mb-2">Phan Quang Vinh</h2>

        <h1 className="text-4xl md:text-6xl font-bold">
          <span className="bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent">
            {text}
          </span>
          <span className="animate-pulse">|</span>
        </h1>
      </section>

      {/* ================= TIMELINE ================= */}
      <section ref={timelineRef} className="py-32 px-6">
        <h2 className="text-3xl font-bold text-center mb-16">
          Học tập và Công tác (2019 → Now)
        </h2>

        <div className="relative max-w-3xl mx-auto">
          <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-[1px] bg-black/10 dark:bg-white/10 opacity-60" />

          <div className="space-y-16">
            {timeline.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 40 }}
                animate={timelineView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.15 }}
                className={`relative flex items-center ${
                  i % 2 === 0 ? "justify-start" : "justify-end"
                }`}
              >
                <motion.div
                  whileHover={{ scale: 1.05, y: -6 }}
                  className="w-[45%] p-5 rounded-2xl bg-white/10 dark:bg-white/5 backdrop-blur-xl border border-black/10 dark:border-white/10"
                >
                  <h3 className="text-lg font-bold">{item.year}</h3>
                  <p className="font-medium">{item.title}</p>
                  <p className="text-sm opacity-70">{item.desc}</p>
                </motion.div>

                <div className="absolute left-1/2 transform -translate-x-1/2 w-3 h-3 rounded-full bg-gradient-to-r from-blue-500 to-purple-500" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= SKILLS ================= */}
      <section ref={skillRef} className="py-24 px-6 text-center">
        <h2 className="text-3xl font-bold mb-10">Kỹ Năng</h2>

        <div className="max-w-2xl mx-auto space-y-6">
          {skills.map((s, i) => (
            <div key={i}>
              <div className="flex justify-between mb-1">
                <span>{s.icon} {s.name}</span>
                <span>{s.value}%</span>
              </div>

              <div className="h-3 bg-black/10 dark:bg-white/10 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-blue-500 to-purple-500 transition-all duration-1000"
                  style={{ width: inView ? `${s.value}%` : "0%" }}
                />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ================= CONTACT (3D APPLE STYLE + FACEBOOK + TELEGRAM) ================= */}
      <section className="py-28 px-6 text-center">
        <h2 className="text-3xl font-bold mb-10">Liên Hệ</h2>

        <div className="max-w-5xl mx-auto grid md:grid-cols-5 gap-6 perspective-[1200px]">

          {[
            {
              icon: "📧",
              title: "Email",
              value: "Email Me",
              link: "mailto:phanquangvinh.cv@gmail.com",
            },
            {
              icon: "📱",
              title: "Phone",
              value: "Call Me",
              link: "tel:+84385708773",
            },
            {
              icon: "💻",
              title: "GitHub",
              value: "Profile",
              link: "https://github.com/QuangVinh2001",
            },
            {
              icon: "📘",
              title: "Facebook",
              value: "Messenger",
              link: "https://m.me/phanquangvinh.cv",
            },
            {
              icon: "✈️",
              title: "Telegram",
              value: "@YeuXaBuonLam",
              link: "https://t.me/yeuxabuonlam",
            },
          ].map((c, i) => (
            <motion.a
              key={i}
              href={c.link}
              target="_blank"
              rel="noreferrer"
              whileHover={{
                scale: 1.1,
                rotateX: 15,
                rotateY: -15,
                translateY: -8,
              }}
              transition={{ type: "spring", stiffness: 200, damping: 15 }}
              className="
                relative p-6 rounded-3xl
                bg-white/10 dark:bg-white/5
                backdrop-blur-xl
                border border-black/10 dark:border-white/10
                shadow-lg hover:shadow-2xl
                transition-all duration-300
                overflow-hidden
              "
              style={{ transformStyle: "preserve-3d" }}
            >
              <div className="text-3xl mb-3">{c.icon}</div>
              <div className="font-semibold">{c.title}</div>
              <div className="text-sm opacity-70">{c.value}</div>

              <div className="absolute inset-0 opacity-0 hover:opacity-100 bg-white/10 rotate-12 blur-xl transition" />
            </motion.a>
          ))}

        </div>
      </section>

      {/* ================= MODAL ================= */}
      <AnimatePresence>
        {showModal && (
          <motion.div
            className="fixed inset-0 bg-black/40 backdrop-blur-xl flex items-center justify-center z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.8 }}
              className="bg-white/70 dark:bg-black/50 p-8 rounded-3xl text-center relative"
            >
              <button
                onClick={() => setShowModal(false)}
                className="absolute top-3 right-3"
              >
                ✕
              </button>

              <img
                src={avatarUrl}
                className="w-28 h-28 rounded-full mx-auto mb-4"
              />

              <h3 className="text-xl font-semibold">Phan Quang Vinh</h3>
              <p className="text-gray-500 mt-2">JavaScript Developer • React •Java</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
