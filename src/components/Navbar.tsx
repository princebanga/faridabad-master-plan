import React, { useState } from 'react';
import { Phone, MessageCircle, Menu, X, ArrowUpRight, ChevronDown } from 'lucide-react';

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

  const Dropdown = ({ label, active, children }: { label: string; active?: boolean; children: React.ReactNode }) => (
    <div className="relative group">
      <button type="button" className={`inline-flex items-center gap-1 py-2 text-sm whitespace-nowrap transition-colors ${active ? 'text-white font-semibold' : 'text-neutral-400 hover:text-white'}`} aria-haspopup="true">
        {label}<ChevronDown className="w-3.5 h-3.5 transition-transform group-hover:rotate-180" />
      </button>
      <div className="invisible opacity-0 translate-y-2 group-hover:visible group-hover:opacity-100 group-hover:translate-y-0 group-focus-within:visible group-focus-within:opacity-100 group-focus-within:translate-y-0 absolute left-0 top-full z-[60] min-w-56 rounded-xl border border-neutral-700 bg-neutral-900 p-2 shadow-2xl transition-all duration-150">
        {children}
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
              <Dropdown label="Group Housing" active={activePage === 'properties'}>
                <DropLink label="Explore Group Housing Projects" page="properties" />
                <a href="/tarang-atlantis-sector-31-faridabad.html" className="block rounded-lg px-3 py-2.5 text-sm text-neutral-300 hover:bg-neutral-800 hover:text-teal-300">Tarang Atlantis · Sector 31 · 3 & 4 BHK + Resale</a>
                <a href="/emerald-sector-87-faridabad.html" className="block rounded-lg px-3 py-2.5 text-sm text-neutral-300 hover:bg-neutral-800 hover:text-teal-300">Emerald Low-Rise · Sector 87 · MDPS Side</a>
                <a href="/upcoming-emerald-high-rise-2bhk-3bhk.html" className="block rounded-lg px-3 py-2.5 text-sm text-neutral-300 hover:bg-neutral-800 hover:text-teal-300">Emerald Highrise · Sector 97</a>
              </Dropdown>
              <Dropdown label="Flats" active={activePage === 'properties'}>
                <a href="/flats-in-faridabad.html" className="block rounded-lg px-3 py-2.5 text-sm text-neutral-300 hover:bg-neutral-800 hover:text-teal-300">Flats in Faridabad · All Configurations</a>
                <a href="/3-bhk-flats-in-faridabad.html" className="block rounded-lg px-3 py-2.5 text-sm text-neutral-300 hover:bg-neutral-800 hover:text-teal-300">3 BHK Flats in Faridabad</a>
                <a href="/4-bhk-flats-in-faridabad.html#projects" className="block rounded-lg px-3 py-2.5 text-sm text-neutral-300 hover:bg-neutral-800 hover:text-teal-300">Emerald Heights · Sector 88 · 4 BHK</a>
              </Dropdown>
              <Dropdown label="Affordable Housing" active={activePage === 'affordable-housing'}>
                <DropLink label="Affordable Housing Overview" page="affordable-housing" />
                <DropLink label="Affordable Projects" page="affordable-housing" hash="projects" />
                <a href="/dreamscape-affordable-project.html" className="block rounded-lg px-3 py-2.5 text-sm text-neutral-300 hover:bg-neutral-800 hover:text-teal-300">DREAMSCAPE · Sector 112 · HRERA 4396</a>
                <DropLink label="Cost Calculator" page="affordable-housing" hash="calculator" />
                <DropLink label="Payment Plan" page="affordable-housing" hash="payment-plan" />
                <DropLink label="Policy & Buyer Preferences" page="affordable-housing" hash="policy" />
                <DropLink label="Draw Results" page="affordable-housing" hash="draw-results" />
                <DropLink label="FAQs" page="affordable-housing" hash="faqs" />
              </Dropdown>
              <Dropdown label="Master Plan" active={['master-plan', 'maps'].includes(activePage)}>
                <DropLink label="Master Plan 2031" page="master-plan" />
                <DropLink label="Maps & Connectivity" page="maps" />
                <DropLink label="Sector Explorer" page="maps" />
              </Dropdown>
              <Dropdown label="Education & Research" active={["resources", "guides"].includes(activePage)}>
                <div className="max-h-[72vh] overflow-y-auto">
                  <div className="px-3 pt-2 pb-1 text-[10px] font-bold uppercase tracking-wider text-teal-400">Project & Plot Research</div>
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
              <button onClick={() => navigate('resources')} className={linkClass('resources')}>Resources</button>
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
          <div className="lg:hidden bg-neutral-900 border-b border-neutral-800 px-4 pt-3 pb-6 space-y-1 max-h-[78vh] overflow-y-auto">
            <button onClick={() => navigate('home')} className="block w-full text-left px-3 py-2.5 rounded-lg text-sm text-neutral-300 hover:bg-neutral-800">Home</button>
            <details className="group rounded-lg">
              <summary className="flex cursor-pointer list-none items-center justify-between px-3 py-2.5 text-sm font-semibold text-neutral-200">Plots <ChevronDown className="w-4 h-4" /></summary>
              <div className="pl-3"><button onClick={() => navigate('properties')} className="block w-full text-left px-3 py-2 text-sm text-neutral-400">Explore Plots & Properties</button><a href="/gulmohar-maple.html" className="block px-3 py-2 text-sm text-neutral-400">Emerald Gulmohar · Sector 97</a><a href="/townfit-project.html" className="block px-3 py-2 text-sm text-neutral-400">Townfit 70 · Sector 70</a><a href="/dameera.html" className="block px-3 py-2 text-sm text-neutral-400">DaMeera City · Sector 121</a><a href="/emerald-sector-109a-faridabad-plots.html" className="block px-3 py-2 text-sm text-amber-300">UPCOMING · Emerald Sector 109A</a><a href="/emerald-sector-97-faridabad-plots.html" className="block px-3 py-2 text-sm text-amber-300">Emerald Gardenia · Sector 97</a><a href="/gulmohar-maple.html" className="block px-3 py-2 text-sm text-neutral-400">Emerald Gulmohar · Sector 97</a><a href="/bhumika-the-mayfair-sector-114-faridabad-plots.html" className="block px-3 py-2 text-sm text-neutral-400">Bhumika – The Mayfair · Sector 114</a><a href="/107th-avenue-sector-107-faridabad-plots.html" className="block px-3 py-2 text-sm text-neutral-400">107th Avenue · Sector 107</a><button onClick={() => navigate('maps')} className="block w-full text-left px-3 py-2 text-sm text-neutral-400">Sector-wise Listings</button></div>
            </details>
            <details className="group rounded-lg"><summary className="flex cursor-pointer list-none items-center justify-between px-3 py-2.5 text-sm font-semibold text-neutral-200">Industrial <ChevronDown className="w-4 h-4" /></summary><div className="pl-3"><a href="/advitya-puram-industrial-plots-sohna.html" className="block px-3 py-2 text-sm text-amber-300">Advitya Puram · Industrial Plots · Sohna</a></div></details>
            <details className="group rounded-lg"><summary className="flex cursor-pointer list-none items-center justify-between px-3 py-2.5 text-sm font-semibold text-neutral-200">Group Housing <ChevronDown className="w-4 h-4" /></summary><div className="pl-3"><button onClick={() => navigate('properties')} className="block w-full text-left px-3 py-2 text-sm text-neutral-400">Explore Group Housing Projects</button><a href="/tarang-atlantis-sector-31-faridabad.html" className="block px-3 py-2 text-sm text-teal-300">Tarang Atlantis · Sector 31 · 3 &amp; 4 BHK + Resale</a><a href="/emerald-sector-87-faridabad.html" className="block px-3 py-2 text-sm text-neutral-400">Emerald Low-Rise · Sector 87 · MDPS Side</a><a href="/upcoming-emerald-high-rise-2bhk-3bhk.html" className="block px-3 py-2 text-sm text-neutral-400">Emerald Highrise · Sector 97</a></div></details>
            <details className="group rounded-lg"><summary className="flex cursor-pointer list-none items-center justify-between px-3 py-2.5 text-sm font-semibold text-neutral-200">Flats <ChevronDown className="w-4 h-4" /></summary><div className="pl-3"><a href="/flats-in-faridabad.html" className="block px-3 py-2 text-sm text-neutral-400">Flats in Faridabad</a><a href="/3-bhk-flats-in-faridabad.html" className="block px-3 py-2 text-sm text-neutral-400">3 BHK Flats</a><a href="/4-bhk-flats-in-faridabad.html#projects" className="block px-3 py-2 text-sm text-teal-300">Emerald Heights · Sector 88 · 4 BHK</a></div></details>
            <details className="group rounded-lg">
              <summary className="flex cursor-pointer list-none items-center justify-between px-3 py-2.5 text-sm font-semibold text-neutral-200">Affordable Housing <ChevronDown className="w-4 h-4" /></summary>
              <div className="pl-3">
                <button onClick={() => navigate('affordable-housing')} className="block w-full text-left px-3 py-2 text-sm text-teal-300">Overview</button><a href="/dreamscape-affordable-project.html" className="block px-3 py-2 text-sm text-neutral-400">DREAMSCAPE · Sector 112</a>
                {['Projects|projects','Cost Calculator|calculator','Payment Plan|payment-plan','Policy & Buyer Preferences|policy','Draw Results|draw-results','FAQs|faqs'].map(item => { const [label, hash] = item.split('|'); return <button key={hash} onClick={() => navigate('affordable-housing', hash)} className="block w-full text-left px-3 py-2 text-sm text-neutral-400 hover:text-teal-300">{label}</button>; })}
              </div>
            </details>
            <details className="group rounded-lg">
              <summary className="flex cursor-pointer list-none items-center justify-between px-3 py-2.5 text-sm font-semibold text-neutral-200">Master Plan <ChevronDown className="w-4 h-4" /></summary>
              <div className="pl-3">
                <button onClick={() => navigate('master-plan')} className="block w-full text-left px-3 py-2 text-sm text-neutral-400">Master Plan 2031</button>
                <button onClick={() => navigate('maps')} className="block w-full text-left px-3 py-2 text-sm text-neutral-400">Maps & Connectivity</button>
                <button onClick={() => navigate('maps')} className="block w-full text-left px-3 py-2 text-sm text-neutral-400">Sector Explorer</button>
              </div>
            </details>
            <details className="group rounded-lg"><summary className="flex cursor-pointer list-none items-center justify-between px-3 py-2.5 text-sm font-semibold text-neutral-200">Education & Research <ChevronDown className="w-4 h-4" /></summary><div className="pl-3 max-h-[60vh] overflow-y-auto">
              <a href="/plots-in-faridabad.html" className="block px-3 py-2 text-sm text-neutral-400">Plots in Faridabad</a><a href="/upcoming.html" className="block px-3 py-2 text-sm text-neutral-400">Upcoming Projects</a><a href="/plot-buying-checklist-haryana.html" className="block px-3 py-2 text-sm text-neutral-400">Plot Buying Checklist</a><a href="/ddjay-plots-haryana-guide.html" className="block px-3 py-2 text-sm text-neutral-400">DDJAY Plots Guide</a><a href="/property-in-sector-97-faridabad.html" className="block px-3 py-2 text-sm text-neutral-400">Sector 97 Property Guide</a><a href="/sector-80-faridabad-property.html" className="block px-3 py-2 text-sm text-neutral-400">Sector 80 Property Guide</a><a href="/sector-81-faridabad-property.html" className="block px-3 py-2 text-sm text-neutral-400">Sector 81 Property Guide</a><a href="/faridabad-live-distance-assistant.html" className="block px-3 py-2 text-sm text-neutral-400">Live Distance Assistant</a>
              <a href="/rera-guide-faridabad.html" className="block px-3 py-2 text-sm text-neutral-400">RERA Guide</a><a href="/rera-project-watch.html" className="block px-3 py-2 text-sm text-neutral-400">RERA Project Watch</a><a href="/rera-master-database.html" className="block px-3 py-2 text-sm text-neutral-400">RERA Master Database</a><a href="/rera-reconciliation-dashboard.html" className="block px-3 py-2 text-sm text-neutral-400">RERA Reconciliation Dashboard</a><a href="/rera-project-promoter.html" className="block px-3 py-2 text-sm text-neutral-400">RERA Promoter Directory</a><a href="/rera-approved-watch.html" className="block px-3 py-2 text-sm text-neutral-400">RERA Approved Watch</a><a href="/pre-rera-project-watch.html" className="block px-3 py-2 text-sm text-neutral-400">Pre-RERA Watch</a><a href="/applied-process-watch.html" className="block px-3 py-2 text-sm text-neutral-400">Applied Process Watch</a><a href="/applied-no-action-watch.html" className="block px-3 py-2 text-sm text-neutral-400">Applied – No Action Watch</a><a href="/rejected-rehearing-watch.html" className="block px-3 py-2 text-sm text-neutral-400">Rejected / Rehearing Watch</a>
              <a href="/property-documents-guide-haryana.html" className="block px-3 py-2 text-sm text-neutral-400">Property Documents Guide</a><a href="/affordable-vs-regular-housing-haryana.html" className="block px-3 py-2 text-sm text-neutral-400">Affordable vs Regular Housing</a><a href="/freehold-vs-leasehold-property.html" className="block px-3 py-2 text-sm text-neutral-400">Freehold vs Leasehold</a><a href="/oc-vs-cc-property.html" className="block px-3 py-2 text-sm text-neutral-400">OC vs CC</a><a href="/faridabad-vs-noida-greater-noida-property-investment.html" className="block px-3 py-2 text-sm text-neutral-400">Faridabad vs Noida</a><a href="/faridabad-master-plan-2031.html" className="block px-3 py-2 text-sm text-neutral-400">Master Plan 2031 Guide</a><a href="/faridabad-map-video-education.html" className="block px-3 py-2 text-sm text-neutral-400">Maps & Connectivity Education</a>
            </div></details>
            <button onClick={() => navigate('resources')} className="block w-full text-left px-3 py-2.5 rounded-lg text-sm text-neutral-300 hover:bg-neutral-800">Resources</button>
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
