import { useParams, useNavigate } from "react-router-dom";
import { projects } from "../../data/projects.js";
import React, { useEffect, useState } from "react";
import { useThemeLang } from "../../context/ThemeLangContext.jsx";
import { ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function ProjetoDetalhes() {
    const { id } = useParams();
    const navigate = useNavigate();
    const { t, lang } = useThemeLang();
    const [activeArchStep, setActiveArchStep] = useState(0);
    const [openDecision, setOpenDecision] = useState(0);

    const projeto = projects.find(
        (proj) => proj.id.toLowerCase().replace(/\s+/g, "") === id
    );

    useEffect(() => {
        setActiveArchStep(0);
        setOpenDecision(0);
    }, [id]);

    // Prevent body scroll when overlay is open and avoid layout shift
    useEffect(() => {
        const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
        
        document.body.style.overflow = "hidden";
        document.documentElement.style.overflow = "hidden";
        document.body.style.paddingRight = `${scrollbarWidth}px`;
        
        return () => {
            document.body.style.overflow = "";
            document.documentElement.style.overflow = "";
            document.body.style.paddingRight = "";
        };
    }, []);

    if (!projeto) {
        return (
            <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ type: "spring", stiffness: 300, damping: 25 }}
                className="fixed inset-0 z-[100] bg-bgcolor flex flex-col items-center justify-center"
            >
                <p className="font-inter font-light text-xl text-main tracking-widest uppercase">
                    Projeto não encontrado
                </p>
                <button
                    onClick={() => navigate('/projetos')}
                    className="mt-8 font-inter text-xs tracking-superwide text-brand uppercase hover:text-main transition-colors"
                >
                    {t('project_details.back')}
                </button>
            </motion.div>
        );
    }

    return (
        <motion.div 
            initial={{ y: "100%", opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: "100%", opacity: 0 }}
            transition={{ type: "spring", stiffness: 250, damping: 35 }}
            className="fixed inset-0 z-[100] bg-bgcolor overflow-y-auto"
        >
            <motion.div 
                initial={{ opacity: 0, scale: 0.95, y: 40 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 40 }}
                transition={{ delay: 0.1, type: "spring", stiffness: 200, damping: 25 }}
                className="w-full relative flex flex-col items-center py-32 px-4 md:px-0 min-h-screen"
            >
                <div className="max-w-[800px] w-full flex flex-col gap-16">
                    
                    <button
                        onClick={() => navigate('/projetos')}
                        className="self-start font-inter text-xs tracking-superwide text-brand uppercase hover:text-main transition-colors"
                    >
                        ← {t('project_details.back')}
                    </button>

                <div className="flex flex-col gap-6">
                    <h1 className="font-inter font-light text-3xl md:text-5xl tracking-tight text-main">
                        {projeto.title}
                    </h1>
                    <p className="font-inter font-light text-base md:text-lg text-brand leading-relaxed max-w-2xl">
                        {projeto[lang]?.description || projeto.description}
                    </p>

                    {/* IMPACT STRIP */}
                    {projeto[lang]?.impact && projeto[lang].impact.length > 0 && (
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                            {projeto[lang].impact.map((metric, idx) => (
                                <div
                                    key={idx}
                                    className="border border-main/15 bg-main/[0.02] p-4 flex flex-col gap-1"
                                >
                                    <span className="font-mono text-base md:text-lg font-medium text-main tracking-tight">
                                        {metric.value}
                                    </span>
                                    <span className="font-inter font-light text-xs text-brand">
                                        {metric.label}
                                    </span>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                <div className="w-full h-[1px] bg-main opacity-20"></div>

                <div className="flex flex-col gap-12 font-inter">

                    {/* INTERACTIVE ARCHITECTURE FLOW */}
                    {projeto[lang]?.architecture && projeto[lang].architecture.length > 0 && (
                        <div className="flex flex-col gap-4">
                            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                                <h3 className="font-mono text-xs tracking-widest text-main uppercase opacity-70">
                                    {t('project_details.architecture_title')}
                                </h3>
                                <span className="font-mono text-[11px] text-brand opacity-70">
                                    {t('project_details.architecture_hint')}
                                </span>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-2">
                                {projeto[lang].architecture.map((node, idx) => {
                                    const isActive = activeArchStep === idx;
                                    return (
                                        <button
                                            key={node.step}
                                            type="button"
                                            onClick={() => setActiveArchStep(idx)}
                                            className={`text-left p-3.5 border transition-all duration-300 flex flex-col gap-1.5 ${
                                                isActive
                                                    ? "border-main bg-main text-bgcolor"
                                                    : "border-main/15 hover:border-main/40 text-main"
                                            }`}
                                        >
                                            <span className={`font-mono text-[11px] ${isActive ? "opacity-75" : "text-brand"}`}>
                                                {node.step}
                                            </span>
                                            <span className="font-inter font-normal text-xs leading-snug">
                                                {node.title}
                                            </span>
                                        </button>
                                    );
                                })}
                            </div>

                            <AnimatePresence mode="wait">
                                {projeto[lang].architecture[activeArchStep] && (
                                    <motion.div
                                        key={activeArchStep}
                                        initial={{ opacity: 0, y: 6 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: -6 }}
                                        transition={{ duration: 0.2 }}
                                        className="border border-main/15 bg-main/[0.02] p-4 md:p-5"
                                    >
                                        <p className="font-inter font-light text-sm md:text-base text-main leading-relaxed">
                                            {projeto[lang].architecture[activeArchStep].detail}
                                        </p>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    )}

                    {/* ARCHITECTURE DECISIONS (MINI ADRs) */}
                    {projeto[lang]?.decisions && projeto[lang].decisions.length > 0 && (
                        <div className="flex flex-col gap-4">
                            <h3 className="font-mono text-xs tracking-widest text-main uppercase opacity-70">
                                {t('project_details.decisions_title')}
                            </h3>

                            <div className="flex flex-col gap-2">
                                {projeto[lang].decisions.map((adr, idx) => {
                                    const isOpen = openDecision === idx;
                                    return (
                                        <div key={idx} className="border border-main/15">
                                            <button
                                                type="button"
                                                onClick={() => setOpenDecision(isOpen ? -1 : idx)}
                                                className="w-full p-4 flex items-center justify-between gap-4 text-left hover:bg-main/[0.03] transition-colors"
                                            >
                                                <span className="font-inter font-normal text-sm md:text-base text-main">
                                                    {adr.title}
                                                </span>
                                                <ChevronDown
                                                    size={16}
                                                    className={`shrink-0 text-brand transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}
                                                />
                                            </button>

                                            <AnimatePresence initial={false}>
                                                {isOpen && (
                                                    <motion.div
                                                        initial={{ height: 0, opacity: 0 }}
                                                        animate={{ height: "auto", opacity: 1 }}
                                                        exit={{ height: 0, opacity: 0 }}
                                                        transition={{ duration: 0.25 }}
                                                        className="overflow-hidden"
                                                    >
                                                        <div className="px-4 pb-4 pt-1 flex flex-col gap-2.5 border-t border-main/10 text-xs md:text-sm font-light text-brand leading-relaxed">
                                                            <p>
                                                                <span className="font-mono text-[11px] uppercase text-main/80 mr-2">
                                                                    {t('project_details.decision_context')}:
                                                                </span>
                                                                {adr.context}
                                                            </p>
                                                            <p>
                                                                <span className="font-mono text-[11px] uppercase text-main/80 mr-2">
                                                                    {t('project_details.decision_choice')}:
                                                                </span>
                                                                {adr.decision}
                                                            </p>
                                                            <p>
                                                                <span className="font-mono text-[11px] uppercase text-main/80 mr-2">
                                                                    {t('project_details.decision_tradeoff')}:
                                                                </span>
                                                                {adr.tradeoff}
                                                            </p>
                                                        </div>
                                                    </motion.div>
                                                )}
                                            </AnimatePresence>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    )}
                    
                    {/* Status */}
                    {projeto[lang]?.status && projeto[lang].status.length > 0 && (
                        <div className="flex flex-col gap-4">
                            <h3 className="font-mono text-xs tracking-widest text-main uppercase opacity-70">
                                {lang === 'pt' ? 'Arquitetura & Entregas' : 'Architecture & Deliverables'}
                            </h3>
                            <ul className="flex flex-col gap-3 text-sm md:text-base font-light text-brand leading-relaxed">
                                {projeto[lang].status.map((item, idx) => (
                                    <li key={idx} className="flex items-start gap-3">
                                        <span className="font-mono text-xs text-main/50 mt-1.5">•</span>
                                        <span>{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    )}

                    {/* Próximos Passos */}
                    {projeto[lang]?.futuro && projeto[lang].futuro.length > 0 && (
                        <div className="flex flex-col gap-4">
                            <h3 className="font-mono text-xs tracking-widest text-main uppercase opacity-70">
                                {lang === 'pt' ? 'Próximos Passos' : 'Next Steps'}
                            </h3>
                            <ul className="flex flex-col gap-3 text-sm md:text-base font-light text-brand leading-relaxed">
                                {projeto[lang].futuro.map((item, idx) => (
                                    <li key={idx} className="flex items-start gap-3">
                                        <span className="font-mono text-xs text-main/50 mt-1.5">•</span>
                                        <span>{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    )}
                    
                    <div className="flex flex-col gap-4">
                        <h3 className="font-mono text-xs tracking-widest text-main uppercase opacity-70">
                            {t('project_details.technologies')}
                        </h3>
                        <div className="flex flex-wrap gap-2.5 font-mono text-xs text-brand">
                            {projeto.tecnologias ? (
                                projeto.tecnologias.map((tech, idx) => (
                                    <span key={idx} className="border border-main/15 px-3 py-1.5 rounded-sm">
                                        {tech}
                                    </span>
                                ))
                            ) : (
                                <>
                                    <span className="border border-main/15 px-3 py-1.5 rounded-sm">{projeto.frontend}</span>
                                    <span className="border border-main/15 px-3 py-1.5 rounded-sm">{projeto.backend}</span>
                                    <span className="border border-main/15 px-3 py-1.5 rounded-sm">{projeto.banco}</span>
                                </>
                            )}
                        </div>
                    </div>

                    <div className="flex gap-8">
                        {projeto.githubUrl && (
                            <a
                                href={projeto.githubUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-xs tracking-superwide text-main hover:opacity-50 transition-opacity uppercase border-b border-main pb-1"
                            >
                                {t('project_details.view_code')}
                            </a>
                        )}

                        {projeto.online && (
                            <a
                                href={projeto.online}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-xs tracking-superwide text-main hover:opacity-50 transition-opacity uppercase border-b border-main pb-1"
                            >
                                {t('project_details.view_live')}
                            </a>
                        )}
                    </div>
                    </div>
                </div>
            </motion.div>
        </motion.div>
    );
}