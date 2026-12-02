import React, { useEffect, useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { developerConfig } from '../config/developer';

const DeveloperPage = () => {
  const titles = ['Full-Stack MERN Developer', 'UI/UX Engineer', 'E-Commerce Builder'];
  const [titleIndex, setTitleIndex] = useState(0);
  const [typedTitle, setTypedTitle] = useState('');
  const [deleting, setDeleting] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });

  useEffect(() => {
    const fullTitle = titles[titleIndex];
    const timeout = window.setTimeout(() => {
      if (!deleting) {
        setTypedTitle(fullTitle.slice(0, typedTitle.length + 1));
        if (typedTitle.length + 1 === fullTitle.length) setDeleting(true);
      } else {
        setTypedTitle(fullTitle.slice(0, Math.max(0, typedTitle.length - 1)));
        if (typedTitle.length <= 1) {
          setDeleting(false);
          setTitleIndex((current) => (current + 1) % titles.length);
        }
      }
    }, deleting ? 35 : 65);
    return () => window.clearTimeout(timeout);
  }, [typedTitle, deleting, titleIndex]);

  const reveal = {
    initial: { opacity: 0, y: 28 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.2 },
  };

  return (
    <main className="relative min-h-screen overflow-hidden text-white">
      <motion.div
        className="fixed left-0 top-0 z-[70] h-1 origin-left"
        style={{ scaleX, background: 'linear-gradient(90deg, #F9A8D4, #C084FC, #FFC107)' }}
      />
      <div className="pointer-events-none absolute left-[-12rem] top-[-10rem] h-[30rem] w-[30rem] rounded-full bg-purple-600/25 blur-[120px]" />
      <div className="pointer-events-none absolute right-[-10rem] top-[25rem] h-[25rem] w-[25rem] rounded-full bg-emerald-500/15 blur-[120px]" />

      {/* Hero Profile Section */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <div className="grid items-center gap-10 md:grid-cols-[0.78fr_1.22fr]">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            whileHover={{ y: -6, rotate: -1 }}
            className="mx-auto relative"
            style={{ perspective: '1000px' }}
          >
            <div
              className="absolute -inset-3 rounded-[2.8rem] blur-2xl pointer-events-none opacity-65"
              style={{ background: 'linear-gradient(135deg, rgba(249,168,212,0.35), rgba(192,132,252,0.35), rgba(52,211,153,0.25))' }}
            />
            <div
              className="relative h-72 w-64 sm:h-80 sm:w-72 overflow-hidden rounded-[2.5rem] border border-[#F9A8D4]/30 shadow-[0_25px_100px_rgba(192,132,252,0.28)] backdrop-blur-xl"
              style={{ background: 'rgba(255,255,255,0.05)' }}
            >
              <img
                src={developerConfig.profileImage}
                alt={developerConfig.name}
                className="h-full w-full object-cover object-[50%_22%] scale-[1.08] transition-transform duration-500 hover:scale-[1.12]"
              />
              <div
                className="absolute inset-0 pointer-events-none"
                style={{ background: 'linear-gradient(to top, rgba(22,8,41,0.75) 0%, transparent 45%)' }}
              />
              <div
                className="absolute bottom-3 left-3 right-3 rounded-2xl px-3.5 py-2 backdrop-blur-md"
                style={{ background: 'rgba(18,7,36,0.72)', border: '1px solid rgba(249,168,212,0.25)' }}
              >
                <p className="text-[10px] font-black uppercase tracking-widest text-[#F9A8D4]">Creator of SHOP.CO</p>
                <p className="text-xs font-bold text-white truncate">{developerConfig.name}</p>
              </div>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8, delay: 0.15 }}>
            <p className="mb-4 text-xs sm:text-sm font-black uppercase tracking-[0.35em] text-[#F9A8D4]">Portfolio / 2026</p>
            <h1 className="text-4xl font-black tracking-tight sm:text-6xl lg:text-7xl text-white">{developerConfig.name}</h1>
            <p className="mt-4 min-h-8 text-lg font-semibold text-[#C084FC] sm:text-2xl">
              {typedTitle}<span className="ml-1 inline-block h-6 w-0.5 animate-pulse bg-[#F9A8D4] align-middle" />
            </p>
            <p className="mt-5 max-w-2xl text-sm sm:text-base leading-7 sm:leading-8 text-white/70">{developerConfig.bio}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              {[
                ['GitHub', developerConfig.social.github],
                ['LinkedIn', developerConfig.social.linkedin],
                ['Portfolio', developerConfig.social.portfolio],
              ].map(([label, href]) => (
                <motion.a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ y: -4, scale: 1.03 }}
                  className="rounded-full border border-white/15 bg-white/[0.06] px-5 py-3 text-sm font-bold text-white backdrop-blur-xl hover:border-[#F9A8D4]/60 hover:bg-white/10 transition"
                >
                  {label}
                </motion.a>
              ))}
              <motion.a
                href={`mailto:${developerConfig.social.email}`}
                whileHover={{ y: -4, scale: 1.03 }}
                className="rounded-full px-6 py-3 text-sm font-black text-black shadow-lg"
                style={{ background: 'linear-gradient(135deg,#F5B041,#FFC107)' }}
              >
                Email Me
              </motion.a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 3D Tools & Technologies Section */}
      <motion.section {...reveal} transition={{ duration: 0.65 }} className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="mb-10 flex items-end justify-between">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.3em] text-[#F9A8D4]">Capabilities &amp; 3D Stack</p>
            <h2 className="mt-2 text-3xl font-black sm:text-4xl text-white">Tools &amp; Technologies</h2>
          </div>
        </div>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4" style={{ perspective: '1200px' }}>
          {developerConfig.skills.map((skill, index) => (
            <motion.div
              key={skill.name}
              {...reveal}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              whileHover={{ y: -10, rotateX: 6, rotateY: -6, scale: 1.02 }}
              className="group relative overflow-hidden rounded-3xl border border-white/15 p-5 backdrop-blur-xl shadow-xl transition-colors hover:border-[#F9A8D4]/50"
              style={{
                background: 'linear-gradient(145deg, rgba(255,255,255,0.07) 0%, rgba(18,8,34,0.65) 100%)',
                transformStyle: 'preserve-3d',
              }}
            >
              {/* Ambient 3D glow */}
              <div
                className="pointer-events-none absolute -right-8 -top-8 h-28 w-28 rounded-full opacity-30 blur-2xl transition-opacity duration-300 group-hover:opacity-70"
                style={{ background: 'radial-gradient(circle, #C084FC, #F9A8D4, transparent)' }}
              />

              {/* 3D Tech Icon Visual */}
              <div className="relative mb-4 flex items-center justify-between gap-3">
                <div
                  className="relative h-20 w-20 shrink-0 overflow-hidden rounded-2xl border border-white/20 shadow-[0_14px_30px_rgba(0,0,0,0.55)] transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3"
                  style={{ background: '#120822' }}
                >
                  <img
                    src={skill.image}
                    alt={`${skill.name} 3D icon`}
                    className="h-full w-full object-cover"
                    loading="lazy"
                  />
                </div>
                <div className="text-right">
                  <span
                    className="inline-block rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#F9A8D4]"
                    style={{ background: 'rgba(249,168,212,0.12)', border: '1px solid rgba(249,168,212,0.25)' }}
                  >
                    {skill.role || 'Tech'}
                  </span>
                  <p className="mt-2 text-lg font-black text-[#FFC107]">{skill.level}%</p>
                </div>
              </div>

              <h3 className="text-base font-black text-white">{skill.name}</h3>
              <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-white/10">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${skill.level}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: 0.15 }}
                  className="h-full rounded-full"
                  style={{ background: 'linear-gradient(90deg, #F9A8D4, #C084FC, #FFC107)' }}
                />
              </div>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* Project Features Section — Same 3D Interactive Cards */}
      <motion.section {...reveal} transition={{ duration: 0.65 }} className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <p className="text-xs font-black uppercase tracking-[0.3em] text-[#C084FC]">Selected Work &amp; 3D Modules</p>
        <h2 className="mt-2 text-3xl font-black sm:text-4xl text-white">SHOP.CO Features</h2>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3" style={{ perspective: '1200px' }}>
          {developerConfig.projectFeatures.map((feature, index) => (
            <motion.div
              key={feature.name}
              {...reveal}
              transition={{ duration: 0.5, delay: index * 0.04 }}
              whileHover={{ y: -10, rotateX: 6, rotateY: -6, scale: 1.02 }}
              className="group relative overflow-hidden rounded-3xl border border-white/15 p-5 backdrop-blur-xl shadow-xl transition-colors hover:border-[#F9A8D4]/50"
              style={{
                background: 'linear-gradient(145deg, rgba(255,255,255,0.07) 0%, rgba(18,8,34,0.65) 100%)',
                transformStyle: 'preserve-3d',
              }}
            >
              {/* Ambient 3D glow */}
              <div
                className="pointer-events-none absolute -right-8 -top-8 h-28 w-28 rounded-full opacity-30 blur-2xl transition-opacity duration-300 group-hover:opacity-70"
                style={{ background: 'radial-gradient(circle, #F9A8D4, #C084FC, transparent)' }}
              />

              {/* 3D Feature Icon Visual */}
              <div className="relative mb-4 flex items-center justify-between gap-3">
                <div
                  className="relative h-20 w-20 shrink-0 overflow-hidden rounded-2xl border border-white/20 shadow-[0_14px_30px_rgba(0,0,0,0.55)] transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3"
                  style={{ background: '#120822' }}
                >
                  <img
                    src={feature.image}
                    alt={`${feature.name} 3D icon`}
                    className="h-full w-full object-cover"
                    loading="lazy"
                  />
                </div>
                <div className="text-right">
                  <span
                    className="inline-block rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#C084FC]"
                    style={{ background: 'rgba(192,132,252,0.14)', border: '1px solid rgba(192,132,252,0.28)' }}
                  >
                    {feature.tag}
                  </span>
                  <p className="mt-2 text-xs font-black text-emerald-400">✓ LIVE</p>
                </div>
              </div>

              <h3 className="text-base font-black text-white">{feature.name}</h3>
              <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-white/10">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: '100%' }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.9, delay: 0.12 }}
                  className="h-full rounded-full"
                  style={{ background: 'linear-gradient(90deg, #C084FC, #F9A8D4, #34D399)' }}
                />
              </div>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* Add Resume PDF Link/Button Here */}
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8" aria-label="Resume placeholder" />

      <footer className="border-t border-white/10 py-10 text-center text-sm text-white/50">
        Designed &amp; built by <a href={developerConfig.social.github} target="_blank" rel="noreferrer" className="font-bold text-[#F9A8D4] hover:underline">{developerConfig.name}</a>
      </footer>
    </main>
  );
};

export default DeveloperPage;
