import React, { useState, useEffect, useRef, Suspense } from 'react';
import { 
  Search, ArrowRight, ShieldCheck, MapPin, Building2, 
  Compass, FileText, BookOpen, Calculator, Download, ExternalLink,
  CheckCircle2, Sparkles, Navigation, Layers, ChevronRight, Eye
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { ALL_PROJECTS, PropertyProject } from '../data/projectsData';
import { OFFICIAL_DOCUMENTS } from '../data/documentsData';
import { SECTORS_DATA } from '../data/sectorsData';
const LazyCityscape3D = React.lazy(() => import('../components/Cityscape3D').then(module => ({ default: module.Cityscape3D })));

const DeferredCityscape3D: React.FC<{ onSelectProjectName: (projectName: string) => void }> = ({ onSelectProjectName }) => {
  const hostRef = useRef<HTMLDivElement>(null);
  const [isNearViewport, setIsNearViewport] = useState(false);
  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    if (!('IntersectionObserver' in window)) { setIsNearViewport(true); return; }
    const observer = new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) {
        setIsNearViewport(true);
        observer.disconnect();
      }
    }, { rootMargin: '500px 0px' });
    observer.observe(host);
    return () => observer.disconnect();
  }, []);
  return (
    <div ref={hostRef} className="min-h-[360px] rounded-2xl overflow-hidden bg-neutral-950 border border-neutral-800">
      {isNearViewport ? (
        <Suspense fallback={<div className="min-h-[360px] flex items-center justify-center text-sm text-neutral-400">Loading interactive 3D city view…</div>}>
          <LazyCityscape3D onSelectProjectName={onSelectProjectName} />
        </Suspense>
      ) : (
        <div className="min-h-[360px] flex flex-col items-center justify-center gap-3 text-center text-neutral-400 px-6">
          <span className="text-sm font-semibold text-neutral-200">Interactive Greater Faridabad 3D map</span>
          <span className="text-xs">The 3D experience loads when you reach this section.</span>
        </div>
      )}
    </div>
  );
};

interface HomePageProps {
  onNavigate: (page: string, params?: Record<string, string>) => void;
  onSelectProject: (project: PropertyProject) => void;
}

const PROJECT_BANNER_IMAGES: Record<string, string> = {
  "dameera-city-121": "/assets/banners/Dameera City Sec-121.png",
  "emerald-gardenia-sector-97": "/assets/banners/Emerald Gardenia Sector 97.png",
  "bptp-skynest-80": "/assets/banners/BPTP Skynest.png",
  "emerald-highrise-97": "/assets/banners/Emerald High-rise sec-97.png",
  "emerald-heights-88": "/assets/banners/Emerald Heights Sec-88 Faridabad.png",
  "emerald-sector-87": "/assets/banners/Emerald Low-rise Sec-87.png",
  "emerald-sector-109a": "/assets/banners/Residential Plots Sec-109A.png",
  "emerald-gulmohar-maple-97": "/images/Emerald Maple Sector-97.png",
  "townfit-70": "/assets/banners/TownFit Residential Plots Sec-70 Faridabad.png",
  "silicon-valley-70": "/images/Sillicon Valley Plots Sec-70.png",
  "adore-legend-ii-119": "/images/Adore Legend 2 Affordable housing sec-119.png",
  "adore-legend-v-119": "/images/Adore legend 5 Affordable housing sec-119.png",
  "107th-avenue-107": "/images/Avenue 107th Plots Sec-107'.png",
  "bhumika-mayfair-sector-114": "/assets/banners/BHUMIKA The Mayfair Plots.png",
  "mansha-senior-living-119": "/assets/banners/Mansha Senior living sec-119.png",
};

type AutoProjectRowProps = {
  title: string;
  eyebrow: string;
  description: string;
  category: string;
  projects: PropertyProject[];
  intervalMs?: number;
  onSelectProject: (project: PropertyProject) => void;
  onViewAll: () => void;
};

const AutoProjectRow: React.FC<AutoProjectRowProps> = ({ title, eyebrow, description, category, projects, intervalMs = 5200, onSelectProject, onViewAll }) => {
  const [page, setPage] = useState(0);
  const [paused, setPaused] = useState(false);
  const pageCount = Math.ceil(projects.length / 2);
  useEffect(() => {
    if (pageCount < 2 || paused) return;
    const timer = window.setInterval(() => setPage(current => (current + 1) % pageCount), intervalMs);
    return () => window.clearInterval(timer);
  }, [pageCount, paused, intervalMs]);
  const visible = projects.slice(page * 2, page * 2 + 2);
  if (!projects.length) return null;
  return (
    <section aria-label={title} className="relative">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-5">
        <div>
          <div className="text-[10px] font-bold tracking-[.2em] text-teal-700">{eyebrow}</div>
          <h3 className="mt-1 text-2xl sm:text-3xl font-bold tracking-tight text-neutral-950">{title}</h3>
          <p className="mt-1 text-sm text-neutral-500">{description}</p>
        </div>
        <button onClick={onViewAll} className="inline-flex items-center gap-2 text-xs font-bold text-teal-800 hover:text-teal-600">Explore collection <ArrowRight className="w-4 h-4" /></button>
      </div>
      <div onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocusCapture={() => setPaused(true)} onBlurCapture={(event) => { if (!event.currentTarget.contains(event.relatedTarget as Node)) setPaused(false); }} className="grid grid-cols-1 md:grid-cols-2 gap-5 min-h-[310px]">
        <AnimatePresence mode="wait">
          <motion.div key={`${category}-${page}`} initial={{ opacity: 0, y: 12, scale: .985 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -8, scale: .99 }} transition={{ duration: .65, ease: [0.22, 1, 0.36, 1] }} className="contents">
            {visible.map(project => (
              <button key={project.id} type="button" onClick={() => onSelectProject(project)} className="group text-left overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-500 focus:outline-none focus:ring-2 focus:ring-teal-500">
                <div className="relative aspect-[16/9] overflow-hidden bg-neutral-100">
                  <img
                    src={PROJECT_BANNER_IMAGES[project.id] || (project.image?.toLowerCase().endsWith('.pdf') ? '/assets/aistudio/anantya-true-habitat-sector-110a-faridabad-site_0be08361.jpg' : project.image)}
                    alt={`${project.name} banner, ${project.sector}, Faridabad`}
                    loading="lazy"
                    decoding="async"
                    className={`h-full w-full transition-transform duration-[1400ms] ease-out group-hover:scale-[1.025] ${PROJECT_BANNER_IMAGES[project.id] ? 'object-contain bg-neutral-50' : 'object-cover'}`}
                  />
                  {!PROJECT_BANNER_IMAGES[project.id] && (
                    <>
                      <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/75 via-transparent to-transparent" />
                      <span className="absolute left-4 top-4 rounded-full border border-white/25 bg-neutral-950/45 px-3 py-1 text-[10px] font-semibold tracking-wide text-white backdrop-blur-md">{project.status}</span>
                      <div className="absolute bottom-4 left-4 right-4 text-white">
                        <div className="text-[11px] text-white/80">{project.sector} · {project.developer}</div>
                        <div className="mt-1 text-xl sm:text-2xl font-bold tracking-tight">{project.name}</div>
                      </div>
                    </>
                  )}
                </div>
                <div className="flex items-center justify-between gap-3 p-4">
                  <div className="min-w-0"><div className="text-sm font-bold text-neutral-900">{project.price}</div><p className="mt-1 text-xs text-neutral-500 line-clamp-1">{project.configurations?.[0] || project.description}</p></div>
                  <span className="shrink-0 inline-flex items-center gap-1 text-xs font-bold text-teal-800">View details <ArrowRight className="h-3.5 w-3.5" /></span>
                </div>
              </button>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
      {pageCount > 1 && <div className="mt-4 flex items-center justify-center gap-2" aria-label={`${title} slides`}>
        {Array.from({ length: pageCount }).map((_, index) => <button key={index} type="button" onClick={() => setPage(index)} aria-label={`Show ${title} group ${index + 1}`} aria-current={page === index ? 'true' : undefined} className={`h-1.5 rounded-full transition-all duration-300 ${page === index ? 'w-8 bg-teal-700' : 'w-1.5 bg-neutral-300 hover:bg-neutral-500'}`} />)}
      </div>}
    </section>
  );
};

const researchItems = [
  { title: 'Faridabad Master Plan 2031', label: 'MASTER PLAN & URBAN DEVELOPMENT', description: 'Understand land use, sector planning, road networks and the city’s planned growth.', page: 'master-plan', image: '/assets/aistudio/faridabad-master-plan-2031.jpg' },
  { title: 'Haryana RERA Project Watch', label: 'RERA & PROJECT DUE DILIGENCE', description: 'Explore project registration information and public records before making a property decision.', page: 'resources', image: '/assets/aistudio/rera-project-watch.jpg' },
  { title: 'Property Buyer Guides', label: 'RESEARCH & BUYER EDUCATION', description: 'Learn about plot checks, approvals, ownership documents and important buyer safeguards.', page: 'guides', image: '/assets/aistudio/property-buyer-guide.jpg' },
  { title: 'Plots in Faridabad', label: 'LOCATION & MARKET RESEARCH', description: 'Compare plotted developments and understand the locations shaping Greater Faridabad.', page: 'properties', image: '/assets/aistudio/greater-faridabad-plots.jpg' }
];

const EducationResearchShowcase: React.FC<{ onNavigate: (page: string) => void }> = ({ onNavigate }) => {
  const [active, setActive] = useState(0);
  useEffect(() => {
    const timer = window.setInterval(() => setActive(current => (current + 1) % researchItems.length), 6000);
    return () => window.clearInterval(timer);
  }, []);
  const item = researchItems[active];
  return (
    <section className="bg-neutral-950 text-white py-16 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
          <div><div className="text-[10px] font-bold tracking-[.24em] text-teal-300">KNOWLEDGE · INSIGHT · INTELLIGENCE</div><h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight">Education & Research</h2><p className="mt-2 max-w-2xl text-sm text-neutral-400">Useful research and practical guides for more informed property decisions in Faridabad.</p></div>
          <div className="text-xs text-neutral-500">A new insight every few seconds</div>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_.9fr] items-center gap-8 lg:gap-14 min-h-[300px]">
          <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-neutral-900 to-teal-950/60 aspect-[16/9]">
            <AnimatePresence mode="wait">
              <motion.div key={item.title} initial={{ opacity: 0, scale: 1.035 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: .99 }} transition={{ duration: .9, ease: 'easeInOut' }} className="absolute inset-0">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_25%,rgba(45,212,191,.25),transparent_40%),linear-gradient(135deg,#111827,#0f3b39)]" />
                <div className="absolute -right-10 -bottom-20 h-72 w-72 rounded-full border border-teal-200/20" />
                <div className="absolute right-10 bottom-8 h-48 w-48 rounded-full border border-teal-200/20" />
                <div className="absolute inset-0 flex items-end p-6 sm:p-9"><div className="max-w-md"><div className="text-[10px] font-bold tracking-[.2em] text-teal-200">{item.label}</div><div className="mt-3 text-3xl sm:text-4xl font-extrabold leading-tight">{item.title}</div></div></div>
              </motion.div>
            </AnimatePresence>
          </div>
          <div>
            <AnimatePresence mode="wait">
              <motion.div key={item.title + '-copy'} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: .55 }} className="min-h-[150px]">
                <div className="text-xs font-semibold text-teal-300">{String(active + 1).padStart(2, '0')} / {String(researchItems.length).padStart(2, '0')}</div>
                <p className="mt-4 text-lg sm:text-xl leading-relaxed text-neutral-200">{item.description}</p>
                <button onClick={() => onNavigate(item.page)} className="mt-6 inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-xs font-bold text-neutral-950 hover:bg-teal-200 transition-colors">Explore this topic <ArrowRight className="h-4 w-4" /></button>
              </motion.div>
            </AnimatePresence>
            <div className="mt-8 flex gap-2">{researchItems.map((entry, index) => <button key={entry.title} type="button" onClick={() => setActive(index)} aria-label={`Show ${entry.title}`} className={`h-1.5 rounded-full transition-all ${active === index ? 'w-9 bg-teal-300' : 'w-2 bg-neutral-600'}`} />)}</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export const HomePage: React.FC<HomePageProps> = ({ onNavigate, onSelectProject }) => {
  const [searchQuery, setSearchQuery] = useState('');

  // Filter items matching search
  const searchResults = searchQuery.trim().length > 1
    ? {
        projects: ALL_PROJECTS.filter(p => 
          p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.sector.toLowerCase().includes(searchQuery.toLowerCase()) ||
          (p.reraNumber && p.reraNumber.toLowerCase().includes(searchQuery.toLowerCase()))
        ),
        sectors: SECTORS_DATA.filter(s =>
          s.sector.toLowerCase().includes(searchQuery.toLowerCase()) ||
          s.name.toLowerCase().includes(searchQuery.toLowerCase())
        ),
        documents: OFFICIAL_DOCUMENTS.filter(d =>
          d.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          d.category.toLowerCase().includes(searchQuery.toLowerCase())
        )
      }
    : null;


  const handleSelectFrom3D = (title: string) => {
    const matched = ALL_PROJECTS.find(p => title.toLowerCase().includes(p.sector.toLowerCase()) || title.toLowerCase().includes(p.name.toLowerCase().split(' ')[0]));
    if (matched) {
      onSelectProject(matched);
    } else {
      onNavigate('properties');
    }
  };

  return (
    <div className="space-y-24 pb-20">
      
      {/* 1. HERO SECTION — Apple-inspired Minimalist Editorial Hero with Motion */}
      <section className="relative overflow-hidden bg-neutral-950 text-white pt-24 pb-32 border-b border-neutral-800">
        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#14b8a6_1px,transparent_1px)] [background-size:28px_28px] pointer-events-none" />
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-teal-500/10 blur-[140px] pointer-events-none rounded-full" />

        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 space-y-8">
          
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-neutral-900/90 border border-neutral-800 text-xs text-teal-400 shadow-inner"
          >
            <span className="w-2 h-2 rounded-full bg-teal-400 animate-pulse" />
            <span className="tracking-wide uppercase font-semibold text-[11px]">Faridabad Real Estate & Urban Planning Intelligence</span>
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white leading-[1.06] text-balance"
          >
            Faridabad Real Estate, Flats, Plots &amp; Master Plan. <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-300 via-emerald-200 to-amber-200">
              Clear, verified, and complete.
            </span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="max-w-2xl mx-auto text-base sm:text-lg text-neutral-300 font-normal leading-relaxed text-balance"
          >
            Explore flats and residential plots in Faridabad, upcoming property projects, 3 & 4 BHK homes, Haryana RERA public records, sector-wise connectivity and the Faridabad Master Plan 2031. Compare locations and check project documents before making a property decision.
          </motion.p>

          <div className="flex flex-wrap items-center justify-center gap-3 text-xs font-semibold">
            <a href="/upcoming.html" className="rounded-full border border-teal-400/40 bg-teal-400/10 px-4 py-2 text-teal-200 hover:bg-teal-400/20">Upcoming Projects in Faridabad</a>
            <a href="/flats-in-faridabad.html" className="rounded-full border border-white/15 px-4 py-2 text-neutral-200 hover:bg-white/10">Flats in Faridabad</a>
            <a href="/plots-in-faridabad.html" className="rounded-full border border-white/15 px-4 py-2 text-neutral-200 hover:bg-white/10">Plots in Faridabad</a>
            <a href="/rera-project-watch.html" className="rounded-full border border-white/15 px-4 py-2 text-neutral-200 hover:bg-white/10">Haryana RERA Project Watch</a>
          </div>

          {/* Master Search Bar with Live Typeahead Results */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="max-w-2xl mx-auto relative text-left"
          >
            <div className="relative flex items-center shadow-2xl rounded-2xl bg-neutral-900/90 border border-neutral-700/80 focus-within:border-teal-400 focus-within:ring-2 focus-within:ring-teal-400/20 transition-all backdrop-blur-xl">
              <Search className="w-5 h-5 text-neutral-400 ml-4 shrink-0" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search projects (Emerald, Skynest, Anantya), sectors (97, 80), RERA numbers..."
                className="w-full bg-transparent px-4 py-4 text-sm text-white placeholder-neutral-500 focus:outline-none"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="mr-4 text-xs text-neutral-400 hover:text-white"
                >
                  Clear
                </button>
              )}
            </div>

            {/* Dropdown Search Results */}
            {searchResults && (
              <div className="absolute top-full left-0 right-0 mt-2 bg-neutral-900 border border-neutral-700 rounded-xl shadow-2xl overflow-hidden z-50 max-h-96 overflow-y-auto">
                {searchResults.projects.length === 0 && searchResults.sectors.length === 0 && searchResults.documents.length === 0 ? (
                  <div className="p-4 text-sm text-neutral-400 text-center">
                    No verified records matching "{searchQuery}"
                  </div>
                ) : (
                  <div className="divide-y divide-neutral-800">
                    {searchResults.projects.length > 0 && (
                      <div className="p-3">
                        <div className="text-[10px] font-bold text-teal-400 uppercase tracking-wider mb-2">Projects</div>
                        {searchResults.projects.map(p => (
                          <button
                            key={p.id}
                            onClick={() => {
                              setSearchQuery('');
                              onSelectProject(p);
                            }}
                            className="w-full text-left px-3 py-2 rounded-lg hover:bg-neutral-800 flex items-center justify-between text-xs text-white transition-colors"
                          >
                            <span className="font-semibold">{p.name} <span className="text-neutral-400 font-normal">({p.sector})</span></span>
                            <span className="text-teal-400 text-[11px] font-mono">{p.price}</span>
                          </button>
                        ))}
                      </div>
                    )}
                    {searchResults.sectors.length > 0 && (
                      <div className="p-3">
                        <div className="text-[10px] font-bold text-amber-400 uppercase tracking-wider mb-2">Sectors & Locations</div>
                        {searchResults.sectors.map(s => (
                          <button
                            key={s.sector}
                            onClick={() => {
                              setSearchQuery('');
                              onNavigate('maps', { sector: s.sector });
                            }}
                            className="w-full text-left px-3 py-2 rounded-lg hover:bg-neutral-800 flex items-center justify-between text-xs text-white transition-colors"
                          >
                            <span className="font-semibold">{s.name}</span>
                            <span className="text-neutral-400 text-[11px]">{s.matureRating}</span>
                          </button>
                        ))}
                      </div>
                    )}
                    {searchResults.documents.length > 0 && (
                      <div className="p-3">
                        <div className="text-[10px] font-bold text-blue-400 uppercase tracking-wider mb-2">Documents & PDFs</div>
                        {searchResults.documents.map(d => (
                          <button
                            key={d.id}
                            onClick={() => {
                              setSearchQuery('');
                              onNavigate('resources');
                            }}
                            className="w-full text-left px-3 py-2 rounded-lg hover:bg-neutral-800 flex items-center justify-between text-xs text-white transition-colors"
                          >
                            <span className="truncate pr-4">{d.title}</span>
                            <span className="text-neutral-400 text-[10px] shrink-0">{d.category}</span>
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}
          </motion.div>

          {/* Quick Metrics Bar */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="pt-8 border-t border-neutral-900 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto text-center"
          >
            <div className="p-3 rounded-xl bg-neutral-900/40 border border-neutral-800/60">
              <div className="text-2xl font-extrabold text-white">6 Research Hubs</div>
              <div className="text-xs text-neutral-400 mt-1">Connected property guides</div>
            </div>
            <div className="p-3 rounded-xl bg-neutral-900/40 border border-neutral-800/60">
              <div className="text-2xl font-extrabold text-teal-400 font-mono">100+ Records</div>
              <div className="text-xs text-neutral-400 mt-1">Haryana RERA Database</div>
            </div>
            <div className="p-3 rounded-xl bg-neutral-900/40 border border-neutral-800/60">
              <div className="text-2xl font-extrabold text-amber-400">Master Plan 2031</div>
              <div className="text-xs text-neutral-400 mt-1">Statutory Maps & Zoning</div>
            </div>
            <div className="p-3 rounded-xl bg-neutral-900/40 border border-neutral-800/60">
              <div className="text-2xl font-extrabold text-emerald-400">Official Sources</div>
              <div className="text-xs text-neutral-400 mt-1">RERA & planning references</div>
            </div>
          </motion.div>

        </div>
      </section>

      {/* 2. REAL 3D SPATIAL CITYSCAPE INTERACTIVE VIEWPORT */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="space-y-4 mb-6">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-teal-600">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Interactive 3D Spatial Experience</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-neutral-900 tracking-tight">
            Explore Greater Faridabad in 3D Space
          </h2>
          <p className="text-neutral-600 text-sm max-w-2xl">
            Inspect BPTP Skynest twin towers (~150m), Emerald Highrise (Sector 97), Anantya (Sector 110A), 
            and the Delhi-Mumbai Expressway corridor in full real-time 3D. Orbit, zoom, toggle lighting, and click towers.
          </p>
        </div>

        {/* 3D Model Component */}
        <DeferredCityscape3D onSelectProjectName={handleSelectFrom3D} />
      </section>

      {/* 3. SIX GATEWAY PATHWAYS (To the other 6 pages) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="space-y-4 mb-10 text-center sm:text-left">
          <div className="text-xs uppercase font-bold tracking-widest text-teal-600">Site Architecture</div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-neutral-900 tracking-tight">
            Explore the Six In-Depth Knowledge Hubs
          </h2>
          <p className="text-neutral-500 text-sm max-w-2xl">
            Everything previously fragmented across 50 separate pages is now systematically organized into six structured destinations.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          
          {/* Card 1: Master Plan */}
          <motion.div 
            whileHover={{ y: -6, transition: { duration: 0.2 } }}
            onClick={() => onNavigate('master-plan')}
            className="group p-6 bg-white rounded-2xl border border-neutral-200 hover:border-teal-500/50 hover:shadow-2xl transition-all cursor-pointer flex flex-col justify-between"
          >
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-xl bg-teal-50 text-teal-700 flex items-center justify-center group-hover:scale-110 transition-transform">
                <Compass className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-neutral-900 group-hover:text-teal-700 transition-colors">
                Master Plan & Urban Development
              </h3>
              <p className="text-xs text-neutral-600 leading-relaxed">
                Official 2031 zoning diagrams, land-use classifications, arterial expressways, and government notifications outside municipal limits.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-neutral-100 flex items-center justify-between text-xs font-semibold text-teal-600">
              <span>Explore Master Plan</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </motion.div>

          {/* Card 2: Properties */}
          <motion.div 
            whileHover={{ y: -6, transition: { duration: 0.2 } }}
            onClick={() => onNavigate('properties')}
            className="group p-6 bg-white rounded-2xl border border-neutral-200 hover:border-emerald-500/50 hover:shadow-2xl transition-all cursor-pointer flex flex-col justify-between"
          >
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center group-hover:scale-110 transition-transform">
                <Building2 className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-neutral-900 group-hover:text-emerald-700 transition-colors">
                Properties & Real Estate Catalog
              </h3>
              <p className="text-xs text-neutral-600 leading-relaxed">
                Explore high-rise homes, residential plots, builder floors, and commercial spaces. Compare options by location, price, and project status.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-neutral-100 flex items-center justify-between text-xs font-semibold text-emerald-600">
              <span>View Property Directory</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </motion.div>

          {/* Card 3: Maps & Sectors */}
          <motion.div 
            whileHover={{ y: -6, transition: { duration: 0.2 } }}
            onClick={() => onNavigate('maps')}
            className="group p-6 bg-white rounded-2xl border border-neutral-200 hover:border-blue-500/50 hover:shadow-2xl transition-all cursor-pointer flex flex-col justify-between"
          >
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-700 flex items-center justify-center group-hover:scale-110 transition-transform">
                <Navigation className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-neutral-900 group-hover:text-blue-700 transition-colors">
                Maps, Sectors & Route Assistant
              </h3>
              <p className="text-xs text-neutral-600 leading-relaxed">
                Interactive GIS map with project markers, live Google Maps route distance calculation, and Sector 80/81/97/119 ground reviews.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-neutral-100 flex items-center justify-between text-xs font-semibold text-blue-600">
              <span>Launch Interactive Map</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </motion.div>

          {/* Card 4: Resources & Documents */}
          <motion.div 
            whileHover={{ y: -6, transition: { duration: 0.2 } }}
            onClick={() => onNavigate('resources')}
            className="group p-6 bg-white rounded-2xl border border-neutral-200 hover:border-amber-500/50 hover:shadow-2xl transition-all cursor-pointer flex flex-col justify-between"
          >
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-xl bg-amber-50 text-amber-700 flex items-center justify-center group-hover:scale-110 transition-transform">
                <FileText className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-neutral-900 group-hover:text-amber-700 transition-colors">
                Government Documents & RERA Library
              </h3>
              <p className="text-xs text-neutral-600 leading-relaxed">
                Downloadable Master Plan PDFs, developer brochures, 100+ RERA project records, promoter directory, and TCP draw results.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-neutral-100 flex items-center justify-between text-xs font-semibold text-amber-600">
              <span>Access Digital Library</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </motion.div>

          {/* Card 5: Guides */}
          <motion.div 
            whileHover={{ y: -6, transition: { duration: 0.2 } }}
            onClick={() => onNavigate('guides')}
            className="group p-6 bg-white rounded-2xl border border-neutral-200 hover:border-purple-500/50 hover:shadow-2xl transition-all cursor-pointer flex flex-col justify-between"
          >
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-xl bg-purple-50 text-purple-700 flex items-center justify-center group-hover:scale-110 transition-transform">
                <BookOpen className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-neutral-900 group-hover:text-purple-700 transition-colors">
                Property Guides, Rules & Knowledge
              </h3>
              <p className="text-xs text-neutral-600 leading-relaxed">
                20-point plot buying checklist, title chain verification, Freehold vs Leasehold, OC vs CC, and key Haryana property regulations.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-neutral-100 flex items-center justify-between text-xs font-semibold text-purple-600">
              <span>Read Buyer Guides</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </motion.div>

          {/* Card 6: Tools & Contact */}
          <motion.div 
            whileHover={{ y: -6, transition: { duration: 0.2 } }}
            onClick={() => onNavigate('tools')}
            className="group p-6 bg-white rounded-2xl border border-neutral-200 hover:border-rose-500/50 hover:shadow-2xl transition-all cursor-pointer flex flex-col justify-between"
          >
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-xl bg-rose-50 text-rose-700 flex items-center justify-center group-hover:scale-110 transition-transform">
                <Calculator className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-neutral-900 group-hover:text-rose-700 transition-colors">
                Interactive Tools & Advisor Helpdesk
              </h3>
              <p className="text-xs text-neutral-600 leading-relaxed">
                Payment-plan tools, area unit converter, video tours, and direct property enquiries.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-neutral-100 flex items-center justify-between text-xs font-semibold text-rose-600">
              <span>Open Calculator & Help</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </motion.div>

        </div>
      </section>

      {/* Dedicated affordable housing information hub */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl border border-teal-900/20 bg-gradient-to-br from-neutral-950 via-neutral-900 to-teal-950 p-8 sm:p-10 text-white">
          <div className="absolute -right-12 -top-12 h-56 w-56 rounded-full bg-teal-400/10 blur-3xl" />
          <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-3xl space-y-3">
              <div className="text-xs font-bold uppercase tracking-widest text-teal-300">Dedicated buyer information hub</div>
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">Affordable Housing in Faridabad</h2>
              <p className="text-sm leading-relaxed text-neutral-300">Explore Haryana affordable housing project records, RERA references, draw information, policy guidance and the restored illustrative flat-cost calculator — all on a separate dedicated page.</p>
            </div>
            <button onClick={() => onNavigate('affordable-housing')} className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-teal-400 px-5 py-3 text-xs font-bold text-neutral-950 transition-colors hover:bg-teal-300">
              Explore Affordable Housing <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>

      {/* Featured Tarang Atlantis direct lead-generation card */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <a href="/tarang-atlantis-sector-31-faridabad.html" className="group block overflow-hidden rounded-3xl border border-amber-700/40 bg-gradient-to-r from-neutral-950 via-stone-900 to-neutral-800 shadow-2xl transition-transform hover:-translate-y-1">
          <div className="grid md:grid-cols-[1.2fr_.8fr] items-center gap-6 p-7 sm:p-10">
            <div>
              <div className="text-xs font-bold uppercase tracking-[.22em] text-amber-300">Featured Group Housing · Sector 31</div>
              <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold text-white">Tarang Atlantis, Faridabad</h2>
              <p className="mt-3 max-w-2xl text-sm sm:text-base leading-relaxed text-neutral-300">3 BHK homes &amp; 4 BHK penthouse · Ground floor completed (latest advisor update) · Approx. 500m from Mewala Maharajpur Metro · Builder offer and resale options.</p>
              <div className="mt-5 flex flex-wrap gap-3"><span className="rounded-lg bg-amber-300 px-4 py-2 text-sm font-bold text-neutral-950">View Project Details →</span><span className="rounded-lg border border-white/20 px-4 py-2 text-sm font-semibold text-white">Builder pricing &amp; resale</span></div>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-6 text-white">
              <div className="text-xs uppercase tracking-widest text-amber-200">Fresh inventory · advisor-shared rate</div>
              <div className="mt-3"><div className="text-2xl font-bold">₹8,500</div><div className="text-xs text-neutral-300">/sq.ft. base rate + ₹480/sq.ft. EDC/IDC</div></div>
              <div className="mt-4 border-t border-white/10 pt-3 text-sm text-neutral-300">Add applicable 5% GST and confirm all charges, unit availability and final price in the latest written cost sheet.</div>
            </div>
          </div>
        </a>
      </section>

      {/* 4. PREMIUM AUTO-ROTATING PROPERTY COLLECTIONS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        <div className="max-w-3xl">
          <div className="text-xs uppercase font-bold tracking-[.22em] text-teal-700">Curated property collection</div>
          <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold tracking-tight text-neutral-950">Find the right property in Faridabad</h2>
          <p className="mt-3 text-sm sm:text-base leading-relaxed text-neutral-600">Explore plotted developments, premium societies, affordable homes and low-rise communities. Each collection updates automatically while staying in its own category.</p>
        </div>
        <AutoProjectRow title="Residential Plots" eyebrow="LAND & INVESTMENT" description="Explore plotted developments across Greater Faridabad and the IMT corridor." category="Plots" intervalMs={3600} projects={ALL_PROJECTS.filter(p => p.category === 'Plots')} onSelectProject={onSelectProject} onViewAll={() => onNavigate('properties')} />
        <AutoProjectRow title="Industrial Plots" eyebrow="INDUSTRIAL & LOGISTICS LAND" description="Explore industrial plotted developments with official approval and use-status checks." category="Industrial" intervalMs={4600} projects={ALL_PROJECTS.filter(p => p.category === 'Industrial')} onSelectProject={onSelectProject} onViewAll={() => onNavigate('properties')} />
        <AutoProjectRow title="High-Rise & Premium Societies" eyebrow="ELEVATED LIVING" description="Discover established and upcoming apartment communities, from spacious family homes to premium residences." category="High-Rise" projects={ALL_PROJECTS.filter(p => p.category === 'High-Rise')} onSelectProject={onSelectProject} onViewAll={() => onNavigate('properties')} />
        <AutoProjectRow title="Affordable Housing" eyebrow="SMART HOME OWNERSHIP" description="Explore policy-led affordable housing projects and verified project information." category="Affordable" projects={ALL_PROJECTS.filter(p => p.category === 'Affordable')} onSelectProject={onSelectProject} onViewAll={() => onNavigate('affordable-housing')} />
        <AutoProjectRow title="Low-Rise & Builder Floors" eyebrow="LOW-DENSITY LIVING" description="Independent-floor communities and low-rise residential options." category="Low-Rise" projects={ALL_PROJECTS.filter(p => p.category === 'Low-Rise')} onSelectProject={onSelectProject} onViewAll={() => onNavigate('properties')} />
      </section>

      {/* 5. EDUCATION & RESEARCH — editorial auto-fade feature */}
      <EducationResearchShowcase onNavigate={onNavigate} />
      <div className="max-w-7xl mx-auto -mt-16 px-4 sm:px-6 lg:px-8 flex flex-wrap gap-3">
          <a href="/flats-in-faridabad.html" className="text-xs font-semibold text-teal-700 hover:text-teal-900">Flats in Faridabad →</a>
          <a href="/3-bhk-flats-in-faridabad.html" className="text-xs font-semibold text-teal-700 hover:text-teal-900">3 BHK Flats in Faridabad →</a>
          <a href="/4-bhk-flats-in-faridabad.html" className="text-xs font-semibold text-teal-700 hover:text-teal-900">4 BHK Flats in Faridabad →</a>
          <a href="/plots-in-faridabad.html" className="text-xs font-semibold text-teal-700 hover:text-teal-900">Plots in Faridabad →</a>
          <a href="/property-in-sector-97-faridabad.html" className="text-xs font-semibold text-teal-700 hover:text-teal-900">Sector 97 Property Guide →</a>
          <a href="/upcoming.html" className="text-xs font-semibold text-teal-700 hover:text-teal-900">Upcoming Projects →</a>
        </div>

      {/* 5. MASTER PLAN & INFRASTRUCTURE ACCORDION BANNER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-br from-neutral-900 via-neutral-900 to-teal-950 text-white rounded-3xl p-8 sm:p-12 border border-neutral-800 shadow-xl grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          <div className="space-y-6">
            <div className="text-xs uppercase font-bold tracking-widest text-teal-400">Regional Infrastructure</div>
            <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
              Faridabad Master Plan 2031 & Mega Growth Corridors
            </h2>
            <p className="text-neutral-300 text-sm leading-relaxed">
              Urban planning is not just about plots and apartments—it is defined by arterial connectivity. 
              Greater Faridabad is witnessing the intersection of India’s most significant transportation backbones.
            </p>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-4 h-4 text-teal-400 shrink-0 mt-0.5" />
                <div className="text-xs text-neutral-200">
                  <strong className="text-white">Delhi–Mumbai Expressway (DND-Sohna Spur):</strong> Rapid 25-minute access to South Delhi and 40 minutes to Gurugram via KMP.
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-4 h-4 text-teal-400 shrink-0 mt-0.5" />
                <div className="text-xs text-neutral-200">
                  <strong className="text-white">Jewar International Airport Greenfield Highway:</strong> 31.42 km dedicated corridor connecting southern sectors directly to Noida International Airport.
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-4 h-4 text-teal-400 shrink-0 mt-0.5" />
                <div className="text-xs text-neutral-200">
                  <strong className="text-white">Manjhawali Bridge & FNG Expressway:</strong> Direct bridge linking Greater Faridabad (Sector 97/98) to Sector 150 Noida.
                </div>
              </div>
            </div>
            <div className="pt-2">
              <button
                onClick={() => onNavigate('master-plan')}
                className="px-5 py-3 rounded-xl bg-teal-400 hover:bg-teal-300 text-neutral-950 text-xs font-bold transition-colors inline-flex items-center gap-2"
              >
                <span>Read Full Master Plan 2031 Guide</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="bg-neutral-800/80 border border-neutral-700/80 rounded-2xl p-6 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-neutral-700">
              <span className="text-xs font-bold uppercase tracking-wider text-neutral-300">Statutory Planning Documents</span>
              <span className="text-[10px] text-teal-400 font-mono">TCP / ULB Verified</span>
            </div>
            <div className="space-y-3 text-xs">
              <div className="p-3 bg-neutral-900 rounded-lg flex items-center justify-between">
                <div>
                  <div className="font-semibold text-white">Final Development Plan 2031 (Controlled Areas)</div>
                  <div className="text-neutral-400 text-[11px]">Official map drawing for areas outside MC limits</div>
                </div>
                <a 
                  href="https://ulbharyana.gov.in/Website/Faridabad/Images/004862ba-be1e-4aaa-a362-642ff52c5e00.pdf" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="p-2 text-teal-400 hover:text-white"
                >
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
              <div className="p-3 bg-neutral-900 rounded-lg flex items-center justify-between">
                <div>
                  <div className="font-semibold text-white">Gazette Notification DTP(F) 2774/18</div>
                  <div className="text-neutral-400 text-[11px]">Enacted 14 March 2018 statutory regulations</div>
                </div>
                <a 
                  href="https://www.greentribunal.gov.in/sites/default/files/news_updates/Rejoinder%20by%20Applicant%20to%20the%20Reply%20of%20R-%203%20in%20OA%20No.%20178%20of%202025%20%28Shiv%20Nadar%20Trust%20Vs.%20State%20of%20Haryana%20%26%20Ors.%29.pdf" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="p-2 text-teal-400 hover:text-white"
                >
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. COMMERCIAL PROPERTY SPOTLIGHT */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl p-8 sm:p-12 border border-neutral-200 shadow-sm">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div className="max-w-2xl space-y-2">
              <div className="text-xs uppercase font-bold tracking-widest text-teal-600">Commercial Property in Faridabad</div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-neutral-900 tracking-tight">
                Explore Commercial Spaces in Greater Faridabad
              </h2>
              <p className="text-neutral-500 text-sm leading-relaxed">
                Looking for a shop or commercial space? Explore the listed opportunities, review location and pricing details, and ask us about current availability.
              </p>
            </div>
            <button
              onClick={() => onNavigate('properties')}
              className="text-xs font-bold text-teal-700 hover:text-teal-900 flex items-center gap-1 self-start sm:self-auto"
            >
              <span>View All Properties</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {ALL_PROJECTS.filter((project) => project.category === 'Commercial').map((project) => (
              <motion.div
                key={project.id}
                whileHover={{ y: -4 }}
                onClick={() => onSelectProject(project)}
                className="bg-neutral-50 rounded-2xl border border-neutral-200 overflow-hidden hover:shadow-lg transition-all cursor-pointer grid grid-cols-1 sm:grid-cols-2"
              >
                <div className="relative min-h-48 sm:min-h-full bg-gradient-to-br from-neutral-950 via-neutral-900 to-teal-950 overflow-hidden flex flex-col items-center justify-center gap-3 p-6">
                  <Building2 className="w-12 h-12 text-teal-300" />
                  <span className="text-sm font-semibold text-white text-center">Commercial opportunity</span>
                  <span className="text-xs text-neutral-300">{project.sector}</span>
                </div>
                <div className="p-5 flex flex-col justify-between gap-4">
                  <div className="space-y-2">
                    <div className="text-xs text-neutral-500">{project.sector} · {project.location}</div>
                    <h3 className="font-bold text-lg text-neutral-900">{project.name}</h3>
                    <div className="text-sm font-extrabold text-teal-700">{project.price}</div>
                    <p className="text-xs text-neutral-600 leading-relaxed">{project.description}</p>
                    <p className="text-xs text-neutral-500">{project.configurations[0]}</p>
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-teal-700">
                    View commercial details <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="mt-6 rounded-2xl bg-neutral-950 text-white p-5 sm:p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <h3 className="font-bold text-base">Looking for a different commercial property?</h3>
              <p className="text-xs text-neutral-300 mt-1">Share your preferred sector, property type and budget with our team.</p>
            </div>
            <a
              href="https://wa.me/919818811971?text=Hi%2C%20I%20am%20looking%20for%20commercial%20property%20in%20Faridabad.%20Please%20help%20me%20with%20available%20options."
              target="_blank"
              rel="noopener noreferrer"
              className="shrink-0 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-teal-400 hover:bg-teal-300 text-neutral-950 text-xs font-bold transition-colors"
            >
              Ask about commercial options <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      {/* 7. VERIFIED RERA & GOVERNMENT RECORDS ARCHIVE SHORTCUT */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-neutral-100 rounded-3xl p-8 sm:p-12 border border-neutral-200">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
            <div>
              <div className="text-xs uppercase font-bold tracking-widest text-teal-700">Digital Archive</div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-neutral-900 tracking-tight mt-1">
                Downloadable Project Blueprints & Official Draw Results
              </h2>
            </div>
            <button
              onClick={() => onNavigate('resources')}
              className="text-xs font-bold text-teal-700 hover:text-teal-900 flex items-center gap-1 self-start sm:self-auto"
            >
              <span>View All Documents</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {OFFICIAL_DOCUMENTS.slice(0, 4).map((doc) => (
              <div
                key={doc.id}
                className="bg-white p-5 rounded-xl border border-neutral-200 flex flex-col justify-between space-y-3 hover:shadow-md transition-all"
              >
                <div className="space-y-1.5">
                  <div className="text-[10px] uppercase font-bold tracking-wider text-teal-600">{doc.category}</div>
                  <h3 className="font-bold text-xs text-neutral-900 line-clamp-2">{doc.title}</h3>
                  <p className="text-[11px] text-neutral-500 line-clamp-2">{doc.description}</p>
                </div>
                <div className="pt-2 border-t border-neutral-100 flex items-center justify-between text-[11px]">
                  <span className="text-neutral-400">{doc.fileType}</span>
                  <a
                    href={doc.downloadUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-bold text-teal-700 hover:text-teal-900 flex items-center gap-1"
                  >
                    <span>View / Download</span>
                    <Download className="w-3 h-3" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. ADVISOR CONTEXT BANNER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-neutral-950 text-white rounded-3xl p-8 sm:p-12 border border-neutral-800 flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="space-y-4 max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-teal-400">
              <Sparkles className="w-4 h-4" />
              <span>Independent Real Estate Due Diligence</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Confused Between Projects, Sectors, or RERA Status?
            </h2>
            <p className="text-neutral-300 text-xs sm:text-sm leading-relaxed">
              Every buyer has different budget thresholds, daily commute vectors, and risk appetites. 
              Talk directly with <strong>Prince Banga</strong> for honest, project-level ground realities 
              free from aggressive developer sales pitches.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto shrink-0">
            <a
              href="tel:+919818811971"
              className="px-6 py-3.5 rounded-xl bg-white text-neutral-950 font-bold text-xs hover:bg-neutral-100 transition-colors text-center"
            >
              Call +91 98188 11971
            </a>
            <a
              href="https://wa.me/919818811971?text=Hi%20Prince%20Banga,%20I%20visited%20FaridabadMasterPlan.in%20and%20need%20property%20advice."
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3.5 rounded-xl bg-teal-500 text-neutral-950 font-bold text-xs hover:bg-teal-400 transition-colors text-center"
            >
              WhatsApp Consultation
            </a>
          </div>
        </div>
      </section>

    </div>
  );
};
