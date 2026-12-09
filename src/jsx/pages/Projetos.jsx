import React from "react";
import { Link, Outlet } from "react-router-dom";
import { projects } from "../../data/projects.js";
import { useThemeLang } from "../../context/ThemeLangContext.jsx";
import { useRevealOnScroll } from "../hooks/useRevealOnScroll.js";
import PageTransition from "../PageTransition.jsx";
import Footer from "../Footer.jsx";

function ProjectCard({ proj, idx, t, lang }) {
    const { ref, isVisible } = useRevealOnScroll(0.2);
    const isRight = idx % 2 !== 0;
    const description = proj[lang]?.description || proj.description || "";
    const topTechs = (proj.tecnologias || []).slice(0, 4);

    return (
        <div 
            ref={ref} 
            className={`w-full flex ${isRight ? 'justify-end' : 'justify-start'} transition-all duration-[1.5s] ease-[cubic-bezier(.16,1,.3,1)] ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-24'}`}
        >
            <Link 
                to={`/projetos/${proj.id}`} 
                className="group relative block w-full md:w-[64%] lg:w-[54%] cursor-pointer"
            >
                {/* Architectural Card */}
                <div className="w-full aspect-[4/3] md:aspect-video overflow-hidden bg-[#f9f9f9] dark:bg-[#111111] flex flex-col justify-between p-6 md:p-10 transition-all duration-700 ease-out group-hover:scale-[1.015] border border-gray-200 dark:border-white/10 group-hover:border-main/40">
                    <div className="flex items-center justify-between w-full">
                        <span className="font-mono text-xs tracking-widest text-brand">
                            {String(idx + 1).padStart(2, '0')}
                        </span>
                        <span className="font-mono text-[11px] tracking-widest uppercase text-brand/80">
                            {proj.backend || proj.frontend || "Full Stack"}
                        </span>
                    </div>

                    <h3 className="font-inter font-light text-2xl md:text-4xl tracking-tight text-main leading-snug group-hover:translate-x-1 transition-transform duration-500">
                        {proj.title}
                    </h3>

                    <div className="flex flex-wrap gap-2">
                        {topTechs.map((tech) => (
                            <span
                                key={tech}
                                className="font-mono text-[11px] text-brand border border-main/15 px-2.5 py-1 rounded-sm"
                            >
                                {tech}
                            </span>
                        ))}
                    </div>
                </div>
                
                {/* Description & CTA below card (no duplicate title) */}
                <div className={`mt-5 flex flex-col gap-2 ${isRight ? 'items-end text-right' : 'items-start text-left'}`}>
                    <p className="font-inter font-light text-sm md:text-base text-brand leading-relaxed max-w-xl line-clamp-2">
                        {description}
                    </p>
                    <span className="font-mono text-xs tracking-widest text-main uppercase mt-1 opacity-70 group-hover:opacity-100 transition-opacity">
                        {t('home.view_project')} →
                    </span>
                </div>
            </Link>
        </div>
    );
}

export default function Projetos() {
    const { t, lang } = useThemeLang();

    return (
        <PageTransition>
            <div className="w-full min-h-screen relative flex flex-col items-center pt-32 pb-40 px-4 md:px-0">
                
                <h1 className="font-inter font-light text-2xl md:text-4xl tracking-superwide text-main uppercase mb-24 text-center">
                    {t('nav.projects') || "PROJETOS"}
                </h1>

                {/* GALLERY SECTION (STAGGERED) */}
                <section className="w-full flex flex-col gap-28 md:gap-32 px-4 md:px-24">
                    {projects.map((proj, idx) => (
                        <ProjectCard key={proj.id} proj={proj} idx={idx} t={t} lang={lang} />
                    ))}
                </section>
            </div>
            
            <Footer />
            <Outlet />
        </PageTransition>
    );
}