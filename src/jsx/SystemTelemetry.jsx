import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { X, Copy, Check, Terminal } from "lucide-react";
import { useThemeLang } from "../context/ThemeLangContext.jsx";

export default function SystemTelemetry() {
    const { isTelemetryOpen, setIsTelemetryOpen, darkMode, lang, t } = useThemeLang();
    const location = useLocation();
    const [loadMs, setLoadMs] = useState("—");
    const [viewport, setViewport] = useState(`${window.innerWidth}×${window.innerHeight}`);
    const [copied, setCopied] = useState(false);

    useEffect(() => {
        const navEntry = performance.getEntriesByType?.("navigation")?.[0];
        if (navEntry && navEntry.loadEventEnd > 0) {
            setLoadMs(`${Math.round(navEntry.loadEventEnd)} ms`);
        } else {
            setLoadMs(`${Math.round(performance.now())} ms`);
        }

        const onResize = () => setViewport(`${window.innerWidth}×${window.innerHeight}`);
        window.addEventListener("resize", onResize);
        return () => window.removeEventListener("resize", onResize);
    }, [isTelemetryOpen]);

    const copyEmail = () => {
        navigator.clipboard?.writeText("pedro_cardoso@ufrrj.br");
        setCopied(true);
        setTimeout(() => setCopied(false), 1500);
    };

    return (
        <AnimatePresence>
            {isTelemetryOpen && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    onClick={() => setIsTelemetryOpen(false)}
                    className="fixed inset-0 z-[120] bg-black/50 backdrop-blur-sm flex items-end sm:items-center justify-center p-4"
                >
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 20 }}
                        transition={{ duration: 0.22 }}
                        onClick={(e) => e.stopPropagation()}
                        className="w-full max-w-md bg-bgcolor border border-main/20 p-6 shadow-2xl flex flex-col gap-5"
                    >
                        <div className="flex items-start justify-between gap-4">
                            <div className="flex items-center gap-2.5">
                                <Terminal size={16} className="text-main" />
                                <div>
                                    <h3 className="font-mono text-xs uppercase tracking-widest text-main">
                                        {t("telemetry.title")}
                                    </h3>
                                    <p className="font-inter font-light text-xs text-brand mt-0.5">
                                        {t("telemetry.subtitle")}
                                    </p>
                                </div>
                            </div>
                            <button
                                type="button"
                                onClick={() => setIsTelemetryOpen(false)}
                                aria-label="Close telemetry"
                                className="text-brand hover:text-main transition-colors"
                            >
                                <X size={18} />
                            </button>
                        </div>

                        <div className="grid grid-cols-2 gap-3 font-mono text-xs">
                            <div className="border border-main/15 p-3 flex flex-col gap-1">
                                <span className="text-[11px] text-brand">{t("telemetry.load_time")}</span>
                                <span className="text-main">{loadMs}</span>
                            </div>
                            <div className="border border-main/15 p-3 flex flex-col gap-1">
                                <span className="text-[11px] text-brand">{t("telemetry.viewport")}</span>
                                <span className="text-main">{viewport}</span>
                            </div>
                            <div className="border border-main/15 p-3 flex flex-col gap-1">
                                <span className="text-[11px] text-brand">{t("telemetry.route")}</span>
                                <span className="text-main truncate">{location.pathname}</span>
                            </div>
                            <div className="border border-main/15 p-3 flex flex-col gap-1">
                                <span className="text-[11px] text-brand">{t("telemetry.theme")}</span>
                                <span className="text-main uppercase">
                                    {darkMode ? "dark" : "light"} / {lang}
                                </span>
                            </div>
                        </div>

                        <div className="flex items-center justify-between pt-2 border-t border-main/15">
                            <span className="font-mono text-[11px] text-brand">
                                React 19 • Vite • Tailwind
                            </span>
                            <button
                                type="button"
                                onClick={copyEmail}
                                className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider border border-main/20 px-3 py-1.5 text-main hover:bg-main hover:text-bgcolor transition-colors"
                            >
                                {copied ? <Check size={12} /> : <Copy size={12} />}
                                <span>{copied ? t("cmd.email_copied") : t("telemetry.copy_email")}</span>
                            </button>
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
