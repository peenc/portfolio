import React, { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
    Search,
    ArrowRight,
    FileText,
    Moon,
    Sun,
    Globe,
    Copy,
    Check,
    Terminal,
    User,
    FolderGit2,
    Home as HomeIcon,
} from "lucide-react";
import { useThemeLang } from "../context/ThemeLangContext.jsx";
import { projects } from "../data/projects.js";

export default function CommandPalette() {
    const {
        isCommandOpen,
        setIsCommandOpen,
        toggleTheme,
        darkMode,
        toggleLang,
        lang,
        toggleAbout,
        setIsTelemetryOpen,
        t,
    } = useThemeLang();

    const navigate = useNavigate();
    const inputRef = useRef(null);
    const [query, setQuery] = useState("");
    const [activeIndex, setActiveIndex] = useState(0);
    const [copied, setCopied] = useState(false);

    useEffect(() => {
        const onKeyDown = (e) => {
            if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
                e.preventDefault();
                setIsCommandOpen((prev) => !prev);
            }
            if (e.key === "Escape" && isCommandOpen) {
                setIsCommandOpen(false);
            }
        };
        window.addEventListener("keydown", onKeyDown);
        return () => window.removeEventListener("keydown", onKeyDown);
    }, [isCommandOpen, setIsCommandOpen]);

    useEffect(() => {
        if (isCommandOpen) {
            setQuery("");
            setActiveIndex(0);
            setTimeout(() => inputRef.current?.focus(), 40);
        }
    }, [isCommandOpen]);

    const closeAndRun = (fn) => {
        setIsCommandOpen(false);
        fn();
    };

    const handleCopyEmail = () => {
        navigator.clipboard?.writeText("pedro_cardoso@ufrrj.br");
        setCopied(true);
        setTimeout(() => {
            setCopied(false);
            setIsCommandOpen(false);
        }, 700);
    };

    const items = useMemo(() => {
        const navItems = [
            {
                id: "nav-home",
                group: t("cmd.nav_group"),
                label: t("nav.home"),
                icon: HomeIcon,
                action: () => closeAndRun(() => navigate("/")),
            },
            {
                id: "nav-projects",
                group: t("cmd.nav_group"),
                label: t("nav.projects"),
                icon: FolderGit2,
                action: () => closeAndRun(() => navigate("/projetos")),
            },
            {
                id: "nav-resume",
                group: t("cmd.nav_group"),
                label: t("nav.resume"),
                icon: FileText,
                action: () => closeAndRun(() => navigate("/curriculo")),
            },
            {
                id: "nav-about",
                group: t("cmd.nav_group"),
                label: t("nav.about"),
                icon: User,
                action: () => closeAndRun(() => toggleAbout()),
            },
        ];

        const projectItems = projects.map((proj) => ({
            id: `proj-${proj.id}`,
            group: t("cmd.projects_group"),
            label: proj.title,
            meta: proj.backend || proj.frontend,
            icon: ArrowRight,
            action: () => closeAndRun(() => navigate(`/projetos/${proj.id}`)),
        }));

        const actionItems = [
            {
                id: "act-email",
                group: t("cmd.actions_group"),
                label: copied ? t("cmd.email_copied") : t("cmd.copy_email"),
                meta: "pedro_cardoso@ufrrj.br",
                icon: copied ? Check : Copy,
                action: handleCopyEmail,
            },
            {
                id: "act-resume-pdf",
                group: t("cmd.actions_group"),
                label: t("cmd.download_resume"),
                meta: lang.toUpperCase(),
                icon: FileText,
                action: () =>
                    closeAndRun(() =>
                        window.open(
                            lang === "pt"
                                ? "/Pedro_Nunes_Cardoso_Resume_PT.pdf"
                                : "/Pedro_Nunes_Cardoso_Resume_EN.pdf",
                            "_blank",
                            "noopener,noreferrer"
                        )
                    ),
            },
            {
                id: "act-theme",
                group: t("cmd.actions_group"),
                label: t("cmd.toggle_theme"),
                icon: darkMode ? Sun : Moon,
                action: () => closeAndRun(() => toggleTheme()),
            },
            {
                id: "act-lang",
                group: t("cmd.actions_group"),
                label: t("cmd.toggle_lang"),
                icon: Globe,
                action: () => closeAndRun(() => toggleLang()),
            },
            {
                id: "act-telemetry",
                group: t("cmd.actions_group"),
                label: t("cmd.open_telemetry"),
                icon: Terminal,
                action: () => closeAndRun(() => setIsTelemetryOpen(true)),
            },
        ];

        return [...navItems, ...projectItems, ...actionItems];
    }, [t, lang, darkMode, copied]);

    const filtered = useMemo(() => {
        const q = query.trim().toLowerCase();
        if (!q) return items;
        return items.filter(
            (item) =>
                item.label.toLowerCase().includes(q) ||
                item.group.toLowerCase().includes(q) ||
                (item.meta && item.meta.toLowerCase().includes(q))
        );
    }, [items, query]);

    useEffect(() => {
        setActiveIndex(0);
    }, [query]);

    const handleKeyDown = (e) => {
        if (filtered.length === 0) return;
        if (e.key === "ArrowDown") {
            e.preventDefault();
            setActiveIndex((prev) => (prev + 1) % filtered.length);
        } else if (e.key === "ArrowUp") {
            e.preventDefault();
            setActiveIndex((prev) => (prev - 1 + filtered.length) % filtered.length);
        } else if (e.key === "Enter") {
            e.preventDefault();
            filtered[activeIndex]?.action();
        }
    };

    return (
        <AnimatePresence>
            {isCommandOpen && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.18 }}
                    onClick={() => setIsCommandOpen(false)}
                    className="fixed inset-0 z-[120] bg-black/50 backdrop-blur-sm flex items-start justify-center pt-[14vh] px-4"
                >
                    <motion.div
                        initial={{ opacity: 0, scale: 0.97, y: -10 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.97, y: -10 }}
                        transition={{ duration: 0.2 }}
                        onClick={(e) => e.stopPropagation()}
                        className="w-full max-w-xl bg-bgcolor border border-main/20 shadow-2xl overflow-hidden"
                    >
                        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-main/15">
                            <Search size={16} className="text-brand shrink-0" />
                            <input
                                ref={inputRef}
                                type="text"
                                value={query}
                                onChange={(e) => setQuery(e.target.value)}
                                onKeyDown={handleKeyDown}
                                placeholder={t("cmd.placeholder")}
                                className="w-full bg-transparent text-sm text-main placeholder:text-brand/60 focus:outline-none font-inter"
                            />
                            <kbd className="font-mono text-[11px] text-brand border border-main/15 px-1.5 py-0.5">
                                ESC
                            </kbd>
                        </div>

                        <div className="max-h-[55vh] overflow-y-auto py-2">
                            {filtered.length === 0 ? (
                                <p className="px-4 py-8 text-center text-xs font-mono text-brand">
                                    {t("cmd.empty")}
                                </p>
                            ) : (
                                filtered.map((item, idx) => {
                                    const Icon = item.icon;
                                    const isActive = idx === activeIndex;
                                    return (
                                        <button
                                            key={item.id}
                                            type="button"
                                            onMouseEnter={() => setActiveIndex(idx)}
                                            onClick={item.action}
                                            className={`w-full px-4 py-2.5 flex items-center justify-between gap-4 text-left transition-colors ${
                                                isActive ? "bg-main text-bgcolor" : "text-main hover:bg-main/5"
                                            }`}
                                        >
                                            <div className="flex items-center gap-3 min-w-0">
                                                <Icon
                                                    size={15}
                                                    className={isActive ? "text-bgcolor" : "text-brand"}
                                                />
                                                <span className="text-sm font-inter font-light truncate">
                                                    {item.label}
                                                </span>
                                            </div>
                                            <div className="flex items-center gap-3 shrink-0">
                                                {item.meta && (
                                                    <span
                                                        className={`font-mono text-[11px] hidden sm:inline ${
                                                            isActive ? "text-bgcolor/80" : "text-brand"
                                                        }`}
                                                    >
                                                        {item.meta}
                                                    </span>
                                                )}
                                                <span
                                                    className={`font-mono text-[10px] uppercase tracking-wider ${
                                                        isActive ? "text-bgcolor/70" : "text-brand/70"
                                                    }`}
                                                >
                                                    {item.group}
                                                </span>
                                            </div>
                                        </button>
                                    );
                                })
                            )}
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
