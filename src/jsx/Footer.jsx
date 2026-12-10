import React from "react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { useThemeLang } from "../context/ThemeLangContext.jsx";

export default function Footer() {
    const { setIsTelemetryOpen, t } = useThemeLang();

    return (
        <footer className="w-full flex flex-col items-center py-12 px-4 md:px-0">
            <div className="max-w-[1200px] w-full flex flex-col md:flex-row justify-between items-center gap-6 border-t border-main border-opacity-20 pt-8">
                <div className="flex flex-col sm:flex-row items-center gap-4">
                    <p className="font-inter font-light text-xs tracking-superwide text-brand uppercase">
                        © {new Date().getFullYear()} Pedro Nunes Cardoso
                    </p>
                    <button
                        type="button"
                        onClick={() => setIsTelemetryOpen(true)}
                        className="flex items-center gap-2 font-mono text-[11px] tracking-widest text-brand hover:text-main transition-colors border border-main/15 px-2.5 py-1"
                    >
                        <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                        <span>{t("telemetry.status")}</span>
                    </button>
                </div>

                <div className="flex gap-8 text-main">
                    <a
                        href="https://github.com/peenc"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:opacity-50 transition-opacity"
                    >
                        <FaGithub size={18} />
                    </a>
                    <a
                        href="https://www.linkedin.com/in/pedro-nunes-683824230/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:opacity-50 transition-opacity"
                    >
                        <FaLinkedin size={18} />
                    </a>
                </div>
            </div>
        </footer>
    );
}
