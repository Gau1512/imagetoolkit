import React from "react";
import Link from "next/link";

interface SEOContentProps {
  why?: { title: string; text: string };
  features?: { title: string; items: string[] };
  steps?: { title: string; items: string[] };
  benefits?: { title: string; items: string[] };
  faq?: { title: string; items: { q: string; a: string }[] };
  relatedTools?: { name: string; href: string }[];
}

export default function SEOContent({
  why,
  features,
  steps,
  benefits,
  faq,
  relatedTools,
}: SEOContentProps) {
  return (
    <article className="section-padding bg-slate-50 border-t border-slate-200">
      <div className="container-main">
        <div className="max-w-4xl mx-auto space-y-16">
          
          {why && (
            <section className="prose prose-slate max-w-none prose-h2:text-3xl prose-h2:mb-6 prose-p:text-lg prose-p:leading-relaxed">
              <h2>{why.title}</h2>
              <p>{why.text}</p>
            </section>
          )}

          <div className="grid md:grid-cols-2 gap-10 lg:gap-16">
            {features && (
              <section className="clean-panel p-8 bg-white border-none shadow-sm">
                <h2 className="text-2xl font-bold text-slate-800 mb-6 flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-blue-100 flex items-center justify-center text-blue-600">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12"/></svg>
                  </div>
                  {features.title}
                </h2>
                <ul className="space-y-4">
                  {features.items.map((item, idx) => (
                    <li key={idx} className="flex items-start">
                      <svg className="w-5 h-5 text-blue-500 mr-3 mt-0.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2.5">
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                      <span className="text-slate-600 leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {benefits && (
              <section className="clean-panel p-8 bg-white border-none shadow-sm">
                <h2 className="text-2xl font-bold text-slate-800 mb-6 flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-emerald-100 flex items-center justify-center text-emerald-600">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>
                  </div>
                  {benefits.title}
                </h2>
                <ul className="space-y-4">
                  {benefits.items.map((item, idx) => (
                    <li key={idx} className="flex items-start">
                      <svg className="w-5 h-5 text-emerald-500 mr-3 mt-0.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2.5">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <span className="text-slate-600 leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </div>

          {steps && (
            <section>
              <h2 className="text-3xl font-bold text-slate-800 text-center mb-10">{steps.title}</h2>
              <div className="grid md:grid-cols-4 gap-6">
                {steps.items.map((item, idx) => (
                  <div key={idx} className="clean-panel p-6 bg-white border border-slate-100 text-center shadow-sm relative overflow-hidden group">
                    <div className="absolute top-0 right-0 w-16 h-16 bg-blue-50 rounded-bl-full -mr-8 -mt-8 transition-transform group-hover:scale-150 duration-500"></div>
                    <div className="relative">
                      <div className="w-12 h-12 rounded-full bg-blue-100 text-blue-600 font-bold text-xl flex items-center justify-center mx-auto mb-5 shadow-sm">
                        {idx + 1}
                      </div>
                      <p className="text-slate-600 leading-snug font-medium">{item}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {faq && (
            <section className="max-w-3xl mx-auto">
              <h2 className="text-3xl font-bold text-slate-800 text-center mb-10">{faq.title}</h2>
              <div className="space-y-6">
                {faq.items.map((item, idx) => (
                  <div key={idx} className="clean-panel p-6 bg-white border border-slate-200">
                    <h3 className="text-lg font-bold text-slate-800 mb-3">{item.q}</h3>
                    <p className="text-slate-600 leading-relaxed">{item.a}</p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {relatedTools && (
            <section className="pt-10 border-t border-slate-200 text-center">
              <h3 className="text-xl font-bold text-slate-800 mb-6">Explore More Tools</h3>
              <div className="flex flex-wrap justify-center gap-3 md:gap-4">
                {relatedTools.map((tool, idx) => (
                  <Link
                    key={idx}
                    href={tool.href}
                    className="px-6 py-3 rounded-full bg-white border border-slate-200 text-slate-700 font-medium text-sm shadow-sm hover:border-blue-300 hover:text-blue-600 hover:shadow-md transition-all whitespace-nowrap"
                  >
                    {tool.name}
                  </Link>
                ))}
              </div>
            </section>
          )}

        </div>
      </div>
    </article>
  );
}
