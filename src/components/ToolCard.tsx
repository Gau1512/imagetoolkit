import Link from "next/link";
import React from "react";

interface ToolCardProps {
  title: string;
  description: string;
  icon: React.ReactNode;
  href: string;
  color: "blue" | "purple" | "green" | "orange" | "amber" | "pink" | "red" | "indigo";
}

const colorMap = {
  blue: "bg-blue-50 text-blue-600 border-blue-100",
  purple: "bg-purple-50 text-purple-600 border-purple-100",
  green: "bg-green-50 text-green-600 border-green-100",
  orange: "bg-orange-50 text-orange-600 border-orange-100",
  amber: "bg-amber-50 text-amber-600 border-amber-100",
  pink: "bg-pink-50 text-pink-600 border-pink-100",
  red: "bg-red-50 text-red-600 border-red-100",
  indigo: "bg-indigo-50 text-indigo-600 border-indigo-100",
};

export default function ToolCard({
  title,
  description,
  icon,
  href,
  color,
}: ToolCardProps) {
  return (
    <Link href={href} className="group block h-full">
      <div className="clean-card h-full p-6 lg:p-8 flex flex-col items-center text-center clean-card-hover">
        <div
          className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-6 shadow-sm border transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3 ${colorMap[color]}`}
        >
          {icon}
        </div>
        <h3 className="text-xl font-bold text-slate-900 mb-3 tracking-tight group-hover:text-blue-600 transition-colors">
          {title}
        </h3>
        <p className="text-slate-500 text-sm md:text-base leading-relaxed mb-4">
          {description}
        </p>
        <div className="mt-auto flex items-center justify-center gap-1.5 text-sm font-semibold text-blue-600 opacity-0 transform translate-y-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0">
          <span>Try it now</span>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 12h14" />
            <path d="m12 5 7 7-7 7" />
          </svg>
        </div>
      </div>
    </Link>
  );
}
