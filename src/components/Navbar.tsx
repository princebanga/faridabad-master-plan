import React, { useState } from 'react';
import { Phone, MessageCircle, Menu, X, ArrowUpRight, ChevronDown, Building2, Home, BadgeIndianRupee, Layers3 } from 'lucide-react';

interface NavbarProps {
  activePage: string;
  setActivePage: (page: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ activePage, setActivePage }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navigate = (id: string, hash?: string) => {
    setActivePage(id);
    setMobileMenuOpen(false);
    const path = id === 'home' ? '/' : `/${id}`;
    window.history.pushState({ page: id }, '', hash ? `${path}#${hash}` : path);
    if (hash) {
      window.setTimeout(() => document.getElementById(hash)?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 120);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const linkClass = (id: string) =>
    `whitespace-nowrap transition-colors relative py-2 text-sm ${activePage === id ? 'text-white font-semibold' : 'text-neutral-400 hover:text-neutral-100'}`;

  const Dropdown = ({ label, active, children, panelClassName = '' }: { label: string; active?: boolean; children: React.ReactNode; panelClassName?: string }) => (
    <div className="relative group [perspective:1200px]">
      <button type="button" className={`inline-flex items-center gap-1.5 py-3 text-sm whitespace-nowrap transition-colors duration-200 ${active ? 'text-white font-semibold' : 'text-neutral-400 hover:text-white'}`} aria-haspopup="true">
        {label}<ChevronDown className="w-3.5 h-3.5 transition-transform duration-300 group-hover:rotate-180" />
        <span className={`absolute inset-x-0 -bottom-px h-0.5 origin-left rounded-full bg-teal-400 transition-transform duration-300 ${active ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'}`} />
      </button>
      <div className={`invisible pointer-events-none opacity-0 translate-y-5 rotate-x-[-7deg] scale-[0.97] group-hover:visible group-hover:pointer-events-auto group-hover:opacity-100 group-hover:translate-y-0 group-hover:rotate-x-0 group-hover:scale-100 group-focus-within:visible group-focus-within:pointer-events-auto group-focus-within:opacity-100 group-focus-within:translate-y-0 group-focus-within:rotate-x-0 group-focus-within:scale-100 absolute left-1/2 top-full z-[60] w-max max-w-[min(92vw,760px)] -translate-x-1/2 rounded-2xl border border-white/10 bg-slate-950/95 p-3 shadow-[0_28px_80px_-24px_rgba(0,0,0,0.85)] ring-1 ring-teal-300/10 backdrop-blur-2xl transition-all duration-300 ease-out ${panelClassName}`}>
        <div className="pointer-events-none absolute inset-0 rounded-2xl bg-[radial-gradient(ellipse_at_top_left,rgba(45,212,191,0.13),transparent_48%),linear-gradient(135deg,rgba(255,255,255,0.045),transparent_55%)]" />
        <div className="relative">{children}</div>
      </div>
    </div>
  );

  const DropLink = ({ label, page, hash }: { label: string; page: string; hash?: string }) => (
    <button type="button" onClick={() => navigate(page, hash)} className="block w-full rounded-lg px-3 py-2.5 text-left text-sm text-neutral-300 hover:bg-neutral-800 hover:text-teal-300 transition-colors">
      {label}
    </button>
  );

  return (
    <>
      <div className="bg-neutral-900 text-neutral-300 border-b border-neutral-800 text-xs py-2 px-4 select-none">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
          <div className="flex items-center gap-2 overflow-hidden text-ellipsis whitespace-nowrap">
            <span className="text-teal-400 font-semibold tracking-wide uppercase text-[10px] bg-teal-950/60 border border-teal-800/80 px-2 py-0.5 rounded">Verified Advisory</span>
            <span className="text-neutral-300 truncate">Master Plan 2031 Maps • Haryana RERA Public Database • Draw Results • Apka Apna Property Advisor</span>
          </div>
          <div className="flex items-center gap-4 text-[11px] shrink-0 font-medium">
            <a href="https://whatsapp.com/channel/0029Vb7cMSv8fewwCtHsRn02" target="_blank" rel="noopener noreferrer" className="text-amber-400 hover:text-amber-300 transition-colors flex items-center gap-1">
              <span>Join WhatsApp Channel</span><ArrowUpRight className="w-3 h-3" />
            </a>
            <span className="text-neutral-600">|</span>
            <a href="tel:+919818811971" className="text-neutral-300 hover:text-white transition-colors flex items-center gap-1"><Phone className="w-3 h-3 text-teal-400" /><span>+91 98188 11971</span></a>
          </div>
        </div>
      </div>

      <header className="sticky top-0 z-50 bg-neutral-900/95 backdrop-blur-md border-b border-neutral-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-5 min-h-16">
            <a href="/" onClick={(e) => { e.preventDefault(); navigate('home'); }} className="text-lg font-bold tracking-tight text-white whitespace-nowrap shrink-0 flex items-center gap-2 group">
              <span className="w-2.5 h-2.5 rounded-full bg-teal-500 group-hover:scale-125 transition-transform" />
              <span>Faridabad<span className="text-teal-400 font-light">MasterPlan</span>.in</span>
            </a>

            <nav className="hidden lg:flex items-center gap-3 xl:gap-5 text-xs xl:text-sm font-medium" aria-label="Main navigation">
              <button onClick={() => navigate('home')} className={linkClass('home')}>Home</button>
              <Dropdown label="Plots" active={activePage === 'properties'}>
                <DropLink label="Explore Plots & Properties" page="properties" />
                <a href="/gulmohar-maple.html" className="block rounded-lg px-3 py-2.5 text-sm text-neutral-300 hover:bg-neutral-800 hover:text-teal-300">Emerald Gulmohar · Sector 97</a>
                <a href="/townfit-project.html" className="block rounded-lg px-3 py-2.5 text-sm text-neutral-300 hover:bg-neutral-800 hover:text-teal-300">Townfit 70 · Sector 70</a>
                <a href="/dameera.html" className="block rounded-lg px-3 py-2.5 text-sm text-neutral-300 hover:bg-neutral-800 hover:text-teal-300">DaMeera City · Sector 121</a>
                <a href="/emerald-sector-109a-faridabad-plots.html" className="block rounded-lg px-3 py-2.5 text-sm text-amber-300 hover:bg-neutral-800">UPCOMING · Emerald Sector 109A</a>
                <a href="/emerald-sector-97-faridabad-plots.html" className="block rounded-lg px-3 py-2.5 text-sm text-amber-300 hover:bg-neutral-800">Emerald Gardenia · Sector 97</a>
                <a href="/gulmohar-maple.html" className="block rounded-lg px-3 py-2.5 text-sm text-neutral-300 hover:bg-neutral-800">Emerald Gulmohar · Sector 97</a>
                <a href="/bhumika-the-mayfair-sector-114-faridabad-plots.html" className="block rounded-lg px-3 py-2.5 text-sm text-neutral-300 hover:bg-neutral-800">Bhumika – The Mayfair · Sector 114</a>
                <a href="/107th-avenue-sector-107-faridabad-plots.html" className="block rounded-lg px-3 py-2.5 text-sm text-neutral-300 hover:bg-neutral-800">107th Avenue · Sector 107</a>
                <DropLink label="Sector-wise Property Listings" page="maps" />
              </Dropdown>
              <Dropdown label="Industrial" active={activePage === "properties"}>
                <a href="/advitya-puram-industrial-plots-sohna.html" className="block rounded-lg px-3 py-2.5 text-sm text-amber-300 hover:bg-neutral-800">Advitya Puram · Industrial Plots · Sohna</a>
              </Dropdown>
              <Dropdown label="Group Housing" active={activePage === 'properties' || activePage === 'affordable-housing'} panelClassName="w-[min(92vw,760px)]">
                <div className="grid grid-cols-2 gap-3 p-2">
                  <a href="/flats-in-faridabad.html" className="group/card relative overflow-hidden rounded-xl border border-teal-300/20 bg-gradient-to-br from-teal-400/15 via-slate-900 to-slate-900 p-4 shadow-lg transition-all duration-300 hover:-translate-y-1 hover:rotate-[-0.5deg] hover:border-teal-300/50 hover:shadow-[0_18px_38px_-18px_rgba(45,212,191,0.5)]">
                    <div className="mb-5 flex items-center justify-between"><span className="rounded-lg bg-teal-300/15 p-2 text-teal-300"><Building2 className="h-5 w-5" /></span><ArrowUpRight className="h-4 w-4 text-teal-300 transition-transform group-hover/card:translate-x-1 group-hover/card:-translate-y-1" /></div>
                    <div className="text-sm font-semibold text-white">Flats in Faridabad</div><div className="mt-1 text-xs text-slate-400">All configurations · Ready & under construction</div>
                  </a>
                  <a href="/3-bhk-flats-in-faridabad.html" className="group/card relative overflow-hidden rounded-xl border border-white/10 bg-gradient-to-br from-sky-400/10 via-slate-900 to-slate-900 p-4 transition-all duration-300 hover:-translate-y-1 hover:border-sky-300/40 hover:shadow-[0_18px_38px_-18px_rgba(56,189,248,0.35)]">
                    <div className="mb-5 flex items-center justify-between"><span className="rounded-lg bg-sky-300/15 p-2 text-sky-300"><Home className="h-5 w-5" /></span><ArrowUpRight className="h-4 w-4 text-sky-300 transition-transform group-hover/card:translate-x-1 group-hover/card:-translate-y-1" /></div>
                    <div className="text-sm font-semibold text-white">3 BHK Flats</div><div className="mt-1 text-xs text-slate-400">Compare budgets and locations</div>
                  </a>
                  <a href="/4-bhk-flats-in-faridabad.html#projects" className="group/card relative overflow-hidden rounded-xl border border-white/10 bg-gradient-to-br from-indigo-400/10 via-slate-900 to-slate-900 p-4 transition-all duration-300 hover:-translate-y-1 hover:border-indigo-300/40 hover:shadow-[0_18px_38px_-18px_rgba(129,140,248,0.35)]">
                    <div className="mb-5 flex items-center justify-between"><span className="rounded-lg bg-indigo-300/15 p-2 text-indigo-300"><Layers3 className="h-5 w-5" /></span><ArrowUpRight className="h-4 w-4 text-indigo-300 transition-transform group-hover/card:translate-x-1 group-hover/card:-translate-y-1" /></div>
                    <div className="text-sm font-semibold text-white">4 BHK Flats</div><div className="mt-1 text-xs text-slate-400">Premium homes · Emerald Heights</div>
                  </a>
                  <button type="button" onClick={() => navigate('affordable-housing')} className="group/card relative overflow-hidden rounded-xl border border-amber-300/20 bg-gradient-to-br from-amber-400/15 via-slate-900 to-slate-900 p-4 text-left transition-all duration-300 hover:-translate-y-1 hover:border-amber-300/50 hover:shadow-[0_18px_38px_-18px_rgba(251,191,36,0.3)]">
                    <div className="mb-5 flex items-center justify-between"><span className="rounded-lg bg-amber-300/15 p-2 text-amber-300"><BadgeIndianRupee className="h-5 w-5" /></span><ArrowUpRight className="h-4 w-4 text-amber-300 transition-transform group-hover/card:translate-x-1 group-hover/card:-translate-y-1" /></div>
                    <div className="text-sm font-semibold text-white">Affordable Flats</div><div className="mt-1 text-xs text-slate-400">Policy-led housing · Projects & buyer tools</div>
                  </button>
                </div>
                <div className="mx-2 mb-2 rounded-xl border border-white/10 bg-white/[0.035] p-3">
                  <div className="mb-2 flex items-center justify-between"><span className="text-[10px] font-bold uppercase tracking-[0.18em] text-teal-300">Featured group housing</span><a href="/runningprojects.html" className="text-xs text-slate-400 transition-colors hover:text-teal-300">All projects ↗</a></div>
                  <div className="grid grid-cols-3 gap-2">
                    <a href="/tarang-atlantis-sector-31-faridabad.html" className="rounded-lg border border-white/5 bg-slate-900/70 px-3 py-2.5 text-xs text-slate-200 transition-all hover:-translate-y-0.5 hover:border-teal-300/30 hover:text-teal-300">Tarang Atlantis<span className="mt-1 block text-[10px] text-slate-500">Sector 31 · 3 & 4 BHK</span></a>
                    <a href="/emerald-sector-87-faridabad.html" className="rounded-lg border border-white/5 bg-slate-900/70 px-3 py-2.5 text-xs text-slate-200 transition-all hover:-translate-y-0.5 hover:border-teal-300/30 hover:text-teal-300">Emerald Low-Rise<span className="mt-1 block text-[10px] text-slate-500">Sector 87</span></a>
                    <a href="/upcoming-emerald-high-rise-2bhk-3bhk.html" className="rounded-lg border border-white/5 bg-slate-900/70 px-3 py-2.5 text-xs text-slate-200 transition-all hover:-translate-y-0.5 hover:border-teal-300/30 hover:text-teal-300">Emerald Highrise<span className="mt-1 block text-[10px] text-slate-500">Sector 97</span></a>
                  </div>
                  <div className="mt-3 flex flex-wrap gap-2"><button onClick={() => navigate('affordable-housing', 'projects')} className="rounded-full border border-amber-300/20 px-3 py-1.5 text-[11px] text-amber-200 transition-colors hover:bg-amber-300/10">Affordable Projects</button><button onClick={() => navigate('properties')} className="rounded-full border border-white/10 px-3 py-1.5 text-[11px] text-slate-300 transition-colors hover:bg-white/10">Explore all group housing</button></div>
                </div>
              </Dropdown>
              <Dropdown label="Education & Research" active={["resources", "guides"].includes(activePage)}>
                <div className="max-h-[72vh] overflow-y-auto">
                  <div className="px-3 pt-2 pb-1 text-[10px] font-bold uppercase tracking-wider text-teal-400">Master Plan & City Maps</div>
                  <DropLink label="Faridabad Master Plan 2031" page="master-plan" />
                  <DropLink label="Maps & Connectivity" page="maps" />
                  <DropLink label="Sector Explorer" page="maps" />
                  <DropLink label="Resources & RERA Database" page="resources" />
                  <div className="px-3 pt-3 pb-1 text-[10px] font-bold uppercase tracking-wider text-teal-400">Project & Plot Research</div>
                  <a href="/plots-in-faridabad.html" className="block rounded-lg px-3 py-2 text-sm text-neutral-300 hover:bg-neutral-800">Plots in Faridabad · Research Guide</a>
                  <a href="/upcoming.html" className="block rounded-lg px-3 py-2 text-sm text-neutral-300 hover:bg-neutral-800">Upcoming Projects · Research Watch</a>
                  <a href="/plot-buying-checklist-haryana.html" className="block rounded-lg px-3 py-2 text-sm text-neutral-300 hover:bg-neutral-800">Plot Buying Checklist</a>
                  <a href="/ddjay-plots-haryana-guide.html" className="block rounded-lg px-3 py-2 text-sm text-neutral-300 hover:bg-neutral-800">DDJAY Plots Haryana Guide</a>
                  <a href="/djday-plots-haryana-guide.html" className="block rounded-lg px-3 py-2 text-sm text-neutral-300 hover:bg-neutral-800">DDJAY Guide (Alternate spelling)</a>
                  <a href="/property-in-sector-97-faridabad.html" className="block rounded-lg px-3 py-2 text-sm text-neutral-300 hover:bg-neutral-800">Sector 97 Property Guide</a>
                  <a href="/sector-80-faridabad-property.html" className="block rounded-lg px-3 py-2 text-sm text-neutral-300 hover:bg-neutral-800">Sector 80 Property Guide</a>
                  <a href="/sector-81-faridabad-property.html" className="block rounded-lg px-3 py-2 text-sm text-neutral-300 hover:bg-neutral-800">Sector 81 Property Guide</a>
                  <a href="/faridabad-live-distance-assistant.html" className="block rounded-lg px-3 py-2 text-sm text-neutral-300 hover:bg-neutral-800">Live Distance Assistant</a>
                  <div className="px-3 pt-3 pb-1 text-[10px] font-bold uppercase tracking-wider text-teal-400">RERA & Compliance Research</div>
                  <a href="/rera-guide-faridabad.html" className="block rounded-lg px-3 py-2 text-sm text-neutral-300 hover:bg-neutral-800">RERA Guide for Buyers</a>
                  <a href="/rera-project-watch.html" className="block rounded-lg px-3 py-2 text-sm text-neutral-300 hover:bg-neutral-800">RERA Project Watch</a>
                  <a href="/rera-master-database.html" className="block rounded-lg px-3 py-2 text-sm text-neutral-300 hover:bg-neutral-800">RERA Master Database</a>
                  <a href="/rera-reconciliation-dashboard.html" className="block rounded-lg px-3 py-2 text-sm text-neutral-300 hover:bg-neutral-800">RERA Reconciliation Dashboard</a>
                  <a href="/rera-project-promoter.html" className="block rounded-lg px-3 py-2 text-sm text-neutral-300 hover:bg-neutral-800">RERA Promoter Directory</a>
                  <a href="/rera-approved-watch.html" className="block rounded-lg px-3 py-2 text-sm text-neutral-300 hover:bg-neutral-800">RERA Approved Watch</a>
                  <a href="/pre-rera-project-watch.html" className="block rounded-lg px-3 py-2 text-sm text-neutral-300 hover:bg-neutral-800">Pre-RERA Project Watch</a>
                  <a href="/applied-process-watch.html" className="block rounded-lg px-3 py-2 text-sm text-neutral-300 hover:bg-neutral-800">Applied Process Watch</a>
                  <a href="/applied-no-action-watch.html" className="block rounded-lg px-3 py-2 text-sm text-neutral-300 hover:bg-neutral-800">Applied – No Action Watch</a>
                  <a href="/rejected-rehearing-watch.html" className="block rounded-lg px-3 py-2 text-sm text-neutral-300 hover:bg-neutral-800">Rejected / Rehearing Watch</a>
                  <div className="px-3 pt-3 pb-1 text-[10px] font-bold uppercase tracking-wider text-teal-400">Buyer Education & Comparisons</div>
                  <a href="/property-documents-guide-haryana.html" className="block rounded-lg px-3 py-2 text-sm text-neutral-300 hover:bg-neutral-800">Property Documents Guide</a>
                  <a href="/affordable-vs-regular-housing-haryana.html" className="block rounded-lg px-3 py-2 text-sm text-neutral-300 hover:bg-neutral-800">Affordable vs Regular Housing</a>
                  <a href="/freehold-vs-leasehold-property.html" className="block rounded-lg px-3 py-2 text-sm text-neutral-300 hover:bg-neutral-800">Freehold vs Leasehold</a>
                  <a href="/oc-vs-cc-property.html" className="block rounded-lg px-3 py-2 text-sm text-neutral-300 hover:bg-neutral-800">OC vs CC Explained</a>
                  <a href="/faridabad-vs-noida-greater-noida-property-investment.html" className="block rounded-lg px-3 py-2 text-sm text-neutral-300 hover:bg-neutral-800">Faridabad vs Noida Property Comparison</a>
                  <a href="/faridabad-master-plan-2031.html" className="block rounded-lg px-3 py-2 text-sm text-neutral-300 hover:bg-neutral-800">Faridabad Master Plan 2031 Guide</a>
                  <a href="/faridabad-map-video-education.html" className="block rounded-lg px-3 py-2 text-sm text-neutral-300 hover:bg-neutral-800">Maps & Connectivity Education</a>
                  <div className="px-3 pt-3 pb-1 text-[10px] font-bold uppercase tracking-wider text-teal-400">More Project Pages & Updates</div>
                  <a href="/bptp-skynest-sector-80-faridabad.html" className="block rounded-lg px-3 py-2 text-sm text-neutral-300 hover:bg-neutral-800">BPTP SkyNest · Sector 80</a>
                  <a href="/mansha-senior-living-sector-119-faridabad.html" className="block rounded-lg px-3 py-2 text-sm text-neutral-300 hover:bg-neutral-800">Mansha Senior Living · Sector 119</a>
                  <a href="/silicon-valley-project.html" className="block rounded-lg px-3 py-2 text-sm text-neutral-300 hover:bg-neutral-800">Silicon Valley Project</a>
                  <a href="/ellington-86-sector-86-faridabad.html" className="block rounded-lg px-3 py-2 text-sm text-neutral-300 hover:bg-neutral-800">Ellington 86 · Sector 86</a>
                  <a href="/mdps.html" className="block rounded-lg px-3 py-2 text-sm text-neutral-300 hover:bg-neutral-800">MDPS Reference</a>
                  <a href="/emerald1.html" className="block rounded-lg px-3 py-2 text-sm text-neutral-300 hover:bg-neutral-800">Emerald Project Information</a>
                  <a href="/dameera1.html" className="block rounded-lg px-3 py-2 text-sm text-neutral-300 hover:bg-neutral-800">DaMeera City Additional Information</a>
                  <a href="/runningprojects.html" className="block rounded-lg px-3 py-2 text-sm text-neutral-300 hover:bg-neutral-800">Ongoing Group Housing Projects</a>
                  <a href="/anantya-draw-result-2026.html" className="block rounded-lg px-3 py-2 text-sm text-neutral-300 hover:bg-neutral-800">Anantya Draw Results</a>
                  <a href="/soha-olivehomes-draw-result.html" className="block rounded-lg px-3 py-2 text-sm text-neutral-300 hover:bg-neutral-800">Soha Olive Homes Draw Results</a>
                  <a href="/adore-legend-2-location-review-pros-cons-form-guide.html" className="block rounded-lg px-3 py-2 text-sm text-neutral-300 hover:bg-neutral-800">Adore Legend-II Location Review</a>
                  <a href="/adore-legend-ii-sector-119-brochure.html" className="block rounded-lg px-3 py-2 text-sm text-neutral-300 hover:bg-neutral-800">Adore Legend-II Brochure</a>
                  <a href="/compare.html" className="block rounded-lg px-3 py-2 text-sm text-neutral-300 hover:bg-neutral-800">Affordable Project Comparison</a>
                  <a href="/video.html" className="block rounded-lg px-3 py-2 text-sm text-neutral-300 hover:bg-neutral-800">Property Videos</a>
                  <a href="/up.html" className="block rounded-lg px-3 py-2 text-sm text-neutral-300 hover:bg-neutral-800">Property Updates</a>
                </div>
              </Dropdown>
              <Dropdown label="More" active={['guides', 'tools'].includes(activePage)}>
                <DropLink label="Buyer Guides" page="guides" />
                <DropLink label="Tools & Calculators" page="tools" />
                <a href="tel:+919818811971" className="block rounded-lg px-3 py-2.5 text-sm text-neutral-300 hover:bg-neutral-800 hover:text-teal-300">Contact Us · 98188 11971</a>
              </Dropdown>
            </nav>

            <div className="flex items-center gap-3 shrink-0">
              <a href="https://wa.me/919818811971?text=Hi%20Prince%20Banga,%20I%20am%20visiting%20FaridabadMasterPlan.in%20and%20would%20like%20guidance." target="_blank" rel="noopener noreferrer" className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold text-neutral-900 bg-teal-400 hover:bg-teal-300 rounded-lg transition-colors whitespace-nowrap">
                <MessageCircle className="w-3.5 h-3.5" /><span>Talk to Advisor</span>
              </a>
              <button type="button" onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="lg:hidden p-2 text-neutral-300 hover:text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-400" aria-expanded={mobileMenuOpen} aria-label="Toggle Navigation Menu">
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="lg:hidden relative overflow-y-auto max-h-[82vh] border-b border-white/10 bg-slate-950/95 px-4 pt-3 pb-6 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.85)] backdrop-blur-2xl before:pointer-events-none before:absolute before:inset-0 before:bg-[radial-gradient(ellipse_at_top_left,rgba(45,212,191,0.12),transparent_55%)]">
            <button onClick={() => navigate('home')} className="block w-full text-left px-3 py-2.5 rounded-lg text-sm text-neutral-300 hover:bg-neutral-800">Home</button>
            <details className="group rounded-lg">
              <summary className="flex cursor-pointer list-none items-center justify-between px-3 py-2.5 text-sm font-semibold text-neutral-200">Plots <ChevronDown className="w-4 h-4" /></summary>
              <div className="pl-3"><button onClick={() => navigate('properties')} className="block w-full text-left px-3 py-2 text-sm text-neutral-400">Explore Plots & Properties</button><a href="/gulmohar-maple.html" className="block px-3 py-2 text-sm text-neutral-400">Emerald Gulmohar · Sector 97</a><a href="/townfit-project.html" className="block px-3 py-2 text-sm text-neutral-400">Townfit 70 · Sector 70</a><a href="/dameera.html" className="block px-3 py-2 text-sm text-neutral-400">DaMeera City · Sector 121</a><a href="/emerald-sector-109a-faridabad-plots.html" className="block px-3 py-2 text-sm text-amber-300">UPCOMING · Emerald Sector 109A</a><a href="/emerald-sector-97-faridabad-plots.html" className="block px-3 py-2 text-sm text-amber-300">Emerald Gardenia · Sector 97</a><a href="/gulmohar-maple.html" className="block px-3 py-2 text-sm text-neutral-400">Emerald Gulmohar · Sector 97</a><a href="/bhumika-the-mayfair-sector-114-faridabad-plots.html" className="block px-3 py-2 text-sm text-neutral-400">Bhumika – The Mayfair · Sector 114</a><a href="/107th-avenue-sector-107-faridabad-plots.html" className="block px-3 py-2 text-sm text-neutral-400">107th Avenue · Sector 107</a><button onClick={() => navigate('maps')} className="block w-full text-left px-3 py-2 text-sm text-neutral-400">Sector-wise Listings</button></div>
            </details>
            <details className="group rounded-lg"><summary className="flex cursor-pointer list-none items-center justify-between px-3 py-2.5 text-sm font-semibold text-neutral-200">Industrial <ChevronDown className="w-4 h-4" /></summary><div className="pl-3"><a href="/advitya-puram-industrial-plots-sohna.html" className="block px-3 py-2 text-sm text-amber-300">Advitya Puram · Industrial Plots · Sohna</a></div></details>
            <details className="group relative rounded-xl border border-white/5 bg-white/[0.025]"><summary className="flex cursor-pointer list-none items-center justify-between rounded-xl px-3 py-3 text-sm font-semibold text-neutral-100 transition-colors hover:bg-white/[0.05]">Group Housing <ChevronDown className="h-4 w-4 text-teal-300 transition-transform group-open:rotate-180" /></summary><div className="grid grid-cols-2 gap-2 px-2 pb-3">
              <a href="/flats-in-faridabad.html" className="rounded-xl border border-teal-300/20 bg-gradient-to-br from-teal-400/15 to-slate-900 p-3 text-sm font-semibold text-white shadow-lg">Flats in Faridabad<span className="mt-1 block text-[10px] font-normal text-slate-400">All configurations</span></a>
              <a href="/3-bhk-flats-in-faridabad.html" className="rounded-xl border border-white/10 bg-gradient-to-br from-sky-400/10 to-slate-900 p-3 text-sm font-semibold text-white">3 BHK Flats<span className="mt-1 block text-[10px] font-normal text-slate-400">Budget & locations</span></a>
              <a href="/4-bhk-flats-in-faridabad.html#projects" className="rounded-xl border border-white/10 bg-gradient-to-br from-indigo-400/10 to-slate-900 p-3 text-sm font-semibold text-white">4 BHK Flats<span className="mt-1 block text-[10px] font-normal text-slate-400">Premium homes</span></a>
              <button onClick={() => navigate('affordable-housing')} className="rounded-xl border border-amber-300/20 bg-gradient-to-br from-amber-400/15 to-slate-900 p-3 text-left text-sm font-semibold text-white">Affordable Flats<span className="mt-1 block text-[10px] font-normal text-slate-400">Policy & projects</span></button>
              <button onClick={() => navigate('affordable-housing', 'projects')} className="col-span-2 rounded-lg border border-amber-300/15 px-3 py-2 text-left text-xs text-amber-200 transition-colors hover:bg-amber-300/10">View Affordable Projects ↗</button>
              <div className="col-span-2 rounded-xl border border-white/10 bg-slate-900/70 p-3">
                <div className="mb-2 flex items-center justify-between"><span className="text-[10px] font-bold uppercase tracking-wider text-teal-300">Featured projects</span><a href="/runningprojects.html" className="text-[10px] text-slate-400">All projects ↗</a></div>
                <a href="/tarang-atlantis-sector-31-faridabad.html" className="block rounded-lg px-2 py-2 text-xs text-slate-200 hover:bg-white/5">Tarang Atlantis · Sector 31</a>
                <a href="/emerald-sector-87-faridabad.html" className="block rounded-lg px-2 py-2 text-xs text-slate-200 hover:bg-white/5">Emerald Low-Rise · Sector 87</a>
                <a href="/upcoming-emerald-high-rise-2bhk-3bhk.html" className="block rounded-lg px-2 py-2 text-xs text-slate-200 hover:bg-white/5">Emerald Highrise · Sector 97</a>
                <button onClick={() => navigate('properties')} className="mt-2 w-full rounded-lg bg-teal-400/10 px-3 py-2 text-left text-xs font-semibold text-teal-200">Explore all Group Housing →</button>
              </div>
            </div></details>
            <details className="group rounded-lg"><summary className="flex cursor-pointer list-none items-center justify-between px-3 py-2.5 text-sm font-semibold text-neutral-200">Education & Research <ChevronDown className="w-4 h-4" /></summary><div className="pl-3 max-h-[60vh] overflow-y-auto">
               <div className="px-3 pt-2 pb-1 text-[10px] font-bold uppercase tracking-wider text-teal-400">Master Plan & City Maps</div>
               <button onClick={() => navigate('master-plan')} className="block w-full text-left px-3 py-2 text-sm text-neutral-400">Faridabad Master Plan 2031</button>
               <button onClick={() => navigate('maps')} className="block w-full text-left px-3 py-2 text-sm text-neutral-400">Maps & Connectivity</button>
               <button onClick={() => navigate('maps')} className="block w-full text-left px-3 py-2 text-sm text-neutral-400">Sector Explorer</button>
               <button onClick={() => navigate('resources')} className="block w-full text-left px-3 py-2 text-sm text-neutral-400">Resources & RERA Database</button>
              <a href="/plots-in-faridabad.html" className="block px-3 py-2 text-sm text-neutral-400">Plots in Faridabad</a><a href="/upcoming.html" className="block px-3 py-2 text-sm text-neutral-400">Upcoming Projects</a><a href="/plot-buying-checklist-haryana.html" className="block px-3 py-2 text-sm text-neutral-400">Plot Buying Checklist</a><a href="/ddjay-plots-haryana-guide.html" className="block px-3 py-2 text-sm text-neutral-400">DDJAY Plots Guide</a><a href="/property-in-sector-97-faridabad.html" className="block px-3 py-2 text-sm text-neutral-400">Sector 97 Property Guide</a><a href="/sector-80-faridabad-property.html" className="block px-3 py-2 text-sm text-neutral-400">Sector 80 Property Guide</a><a href="/sector-81-faridabad-property.html" className="block px-3 py-2 text-sm text-neutral-400">Sector 81 Property Guide</a><a href="/faridabad-live-distance-assistant.html" className="block px-3 py-2 text-sm text-neutral-400">Live Distance Assistant</a>
              <a href="/rera-guide-faridabad.html" className="block px-3 py-2 text-sm text-neutral-400">RERA Guide</a><a href="/rera-project-watch.html" className="block px-3 py-2 text-sm text-neutral-400">RERA Project Watch</a><a href="/rera-master-database.html" className="block px-3 py-2 text-sm text-neutral-400">RERA Master Database</a><a href="/rera-reconciliation-dashboard.html" className="block px-3 py-2 text-sm text-neutral-400">RERA Reconciliation Dashboard</a><a href="/rera-project-promoter.html" className="block px-3 py-2 text-sm text-neutral-400">RERA Promoter Directory</a><a href="/rera-approved-watch.html" className="block px-3 py-2 text-sm text-neutral-400">RERA Approved Watch</a><a href="/pre-rera-project-watch.html" className="block px-3 py-2 text-sm text-neutral-400">Pre-RERA Watch</a><a href="/applied-process-watch.html" className="block px-3 py-2 text-sm text-neutral-400">Applied Process Watch</a><a href="/applied-no-action-watch.html" className="block px-3 py-2 text-sm text-neutral-400">Applied – No Action Watch</a><a href="/rejected-rehearing-watch.html" className="block px-3 py-2 text-sm text-neutral-400">Rejected / Rehearing Watch</a>
              <a href="/property-documents-guide-haryana.html" className="block px-3 py-2 text-sm text-neutral-400">Property Documents Guide</a><a href="/affordable-vs-regular-housing-haryana.html" className="block px-3 py-2 text-sm text-neutral-400">Affordable vs Regular Housing</a><a href="/freehold-vs-leasehold-property.html" className="block px-3 py-2 text-sm text-neutral-400">Freehold vs Leasehold</a><a href="/oc-vs-cc-property.html" className="block px-3 py-2 text-sm text-neutral-400">OC vs CC</a><a href="/faridabad-vs-noida-greater-noida-property-investment.html" className="block px-3 py-2 text-sm text-neutral-400">Faridabad vs Noida</a><a href="/faridabad-master-plan-2031.html" className="block px-3 py-2 text-sm text-neutral-400">Master Plan 2031 Guide</a><a href="/faridabad-map-video-education.html" className="block px-3 py-2 text-sm text-neutral-400">Maps & Connectivity Education</a>
            </div></details>
            <details className="group rounded-lg">
              <summary className="flex cursor-pointer list-none items-center justify-between px-3 py-2.5 text-sm font-semibold text-neutral-200">More <ChevronDown className="w-4 h-4" /></summary>
              <div className="pl-3">
                <button onClick={() => navigate('guides')} className="block w-full text-left px-3 py-2 text-sm text-neutral-400">Buyer Guides</button>
                <button onClick={() => navigate('tools')} className="block w-full text-left px-3 py-2 text-sm text-neutral-400">Tools & Calculators</button>
                <a href="tel:+919818811971" className="block px-3 py-2 text-sm text-neutral-400">Contact Us · 98188 11971</a>
              </div>
            </details>
            <div className="pt-4 border-t border-neutral-800 flex flex-col gap-2">
              <a href="tel:+919818811971" className="flex items-center justify-center gap-2 w-full py-2.5 rounded-lg bg-neutral-800 text-white text-xs font-semibold"><Phone className="w-3.5 h-3.5 text-teal-400" /><span>Call Advisor (+91 98188 11971)</span></a>
              <a href="https://wa.me/919818811971?text=Hi%20Prince%20Banga,%20I%20am%20visiting%20FaridabadMasterPlan.in%20and%20would%20like%20guidance." target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 w-full py-2.5 rounded-lg bg-teal-500 text-neutral-950 text-xs font-bold"><MessageCircle className="w-3.5 h-3.5" /><span>WhatsApp Advisor</span></a>
            </div>
          </div>
        )}
      </header>
    </>
  );
};
