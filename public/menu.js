// menu.js - Global Navigation Component with Dropdowns, News Ticker & Smart PWA Installer
const globalMenuHTML = `
    <style>
        .top-navbar { 
            display: flex; justify-content: space-between; align-items: center; 
            background-color: #0f172a; padding: 15px 5%; color: white; 
            border-bottom: 2px solid #0d9488; position: sticky; top: 0; z-index: 9999;
            font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Arial, sans-serif;
        }
        .nav-logo { font-size: 20px; font-weight: 800; letter-spacing: 0.5px; color: #0d9488; text-decoration: none; }
        
        .nav-container { display: flex; align-items: center; gap: 14px; min-width: 0; }
        
        .nav-links { list-style: none; display: flex; margin: 0; padding: 0; align-items: center; }
        .nav-links li { margin-left: 14px; position: relative; padding: 10px 0; } 
        .nav-links a { color: #f8fafc; text-decoration: none; font-size: 13px; font-weight: 600; text-transform: uppercase; transition: color 0.3s; white-space: nowrap; }
        .nav-links a:hover { color: #0d9488; }

        /* Dropdown Container */
        .dropdown-content { 
            display: none; 
            position: absolute; 
            background-color: #ffffff; 
            min-width: 240px; 
            box-shadow: 0px 10px 25px rgba(0,0,0,0.2); 
            z-index: 10000; 
            border-radius: 8px; 
            top: 100%; 
            left: 0; 
            border-top: 3px solid #0d9488;
        }

        .education-dropdown { min-width: 275px; }
        .education-dropdown .sub-dropdown > a { font-weight: 700; background: #f8fafc; }
        .education-dropdown .sub-dropdown-content { min-width: 255px; max-height: 75vh; overflow-y: auto; }
        .mobile-education-group { margin-left: 8px; border-bottom: 1px solid #334155; }
        .mobile-education-group summary { color: #99f6e4; padding: 11px 8px; font-weight: 700; cursor: pointer; list-style-position: inside; }
        .mobile-education-group a { padding-left: 20px; font-weight: 500; }

        /* Show dropdown on hover */
        .dropdown:hover .dropdown-content { 
            display: block; 
        }

        /* Sub-menu Links */
        .dropdown-content a { 
            color: #1e293b !important; 
            padding: 12px 18px; 
            display: block; 
            border-bottom: 1px solid #f1f5f9; 
            text-transform: none; 
            font-size: 14px; 
            font-weight: 500;
            transition: all 0.2s ease;
            position: relative;
        }

        .dropdown-content a:hover { 
            background-color: #f8fafc; 
            color: #0d9488 !important; 
            padding-left: 25px; 
        }

        /* --- Nested Sub-Dropdown CSS --- */
        .sub-dropdown { position: relative; }
        
        .sub-dropdown-content {
            display: none; position: absolute; background-color: #ffffff;
            min-width: 200px; box-shadow: 0px 10px 25px rgba(0,0,0,0.2);
            z-index: 10001; border-radius: 8px; top: 0; 
            left: 100%; border-left: 3px solid #0d9488;
        }

        .sub-dropdown:hover .sub-dropdown-content { display: block; }
        .sub-arrow { float: right; font-size: 12px; margin-top: 2px; }

        /* News Ticker Styling */
        .news-ticker {
            background-color: #1e293b;
            color: #f8fafc;
            padding: 8px 5%;
            font-size: 13px;
            font-weight: 600;
            border-bottom: 1px solid #334155;
            font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Arial, sans-serif;
        }
        .news-ticker marquee {
            display: block;
            line-height: 1;
        }

        /* PWA Install Button Styling */
        #pwa-install-btn {
            display: none; /* Hidden by default */
            align-items: center;
            gap: 6px;
            background: linear-gradient(135deg, #0d9488 0%, #0f766e 100%);
            color: white;
            border: none;
            padding: 8px 16px;
            border-radius: 6px;
            font-size: 14px;
            font-weight: 600;
            cursor: pointer;
            box-shadow: 0 0 12px rgba(13, 148, 136, 0.4);
            transition: transform 0.2s ease, box-shadow 0.2s ease;
            animation: pulseGlow 2s infinite;
        }
        #pwa-install-btn:hover {
            transform: translateY(-1px);
            box-shadow: 0 0 18px rgba(13, 148, 136, 0.6);
        }
        @keyframes pulseGlow {
            0% { box-shadow: 0 0 12px rgba(13, 148, 136, 0.4); }
            50% { box-shadow: 0 0 20px rgba(13, 148, 136, 0.8); }
            100% { box-shadow: 0 0 12px rgba(13, 148, 136, 0.4); }
        }

        .mobile-menu-btn { display:none; background:transparent; border:1px solid #334155; color:#fff; border-radius:7px; padding:8px 11px; font-size:18px; cursor:pointer; }
        .mobile-menu-panel { display:none; background:#0f172a; border-top:1px solid #334155; padding:8px 16px 14px; }
        .mobile-menu-panel a { display:block; color:#f8fafc; text-decoration:none; padding:11px 8px; border-bottom:1px solid #1e293b; font-size:14px; font-weight:600; }
        .mobile-menu-panel a:hover { color:#5eead4; }
        @media (max-width: 968px) {
            .nav-links { display: none; }
            .mobile-menu-btn { display:block; }
            .mobile-menu-panel.open { display:block; }
            .nav-container { gap:8px; }
            .top-navbar { padding:12px 16px; }
            .nav-logo { font-size:17px; }
        }
    </style>

    <nav class="top-navbar">
        <a href="index.html" class="nav-logo">FARIDABAD PORTAL</a>
        
        <div class="nav-container">
            <ul class="nav-links">
                <li><a href="index.html">Home</a></li>
                
                <li class="dropdown">
                    <a href="javascript:void(0)" class="dropbtn">Plots ▾</a>
                    <div class="dropdown-content">
                        <div class="sub-dropdown">
                            <a href="emerald-projects-faridabad.html">Emerald Projects in Faridabad · All Developments</a>
                            <a href="javascript:void(0)">Ongoing Plot Projects <span class="sub-arrow">▸</span></a>
                            <div class="sub-dropdown-content">
                                <a href="dameera.html">DaMeera City · Sector 121</a>
                                <a href="bhumika-the-mayfair-sector-114-faridabad-plots.html">Bhumika – The Mayfair · Sector 114</a>
                                <a href="gulmohar-maple.html">Emerald Gulmohar · Sector 97</a>
                                <a href="emerald-sector-97-faridabad-plots.html">EMERALD GARDENIA · Sector 97 Residential Plots</a>
                                <a href="emerald-sector-109a-faridabad-plots.html">UPCOMING · Emerald Sector 109A Plots</a>
                                <a href="townfit-project.html">Townfit 70 · Sector 70</a>
                                <a href="silicon-valley-project.html">Silicon Valley</a>
                                <a href="107th-avenue-sector-107-faridabad-plots.html">107th Avenue – Sector 107</a>
                            </div>
                        </div>
                        <div class="sub-dropdown">
                            <a href="javascript:void(0)">Industrial Plots <span class="sub-arrow">▸</span></a>
                            <div class="sub-dropdown-content">
                                <a href="advitya-puram-industrial-plots-sohna.html">Advitya Puram · Industrial Plots (Sohna)</a>
                            </div>
                        </div>
                    </div>
                </li>
                
             <li class="dropdown">
                    <a href="javascript:void(0)" class="dropbtn">Homes & Apartments ▾</a>

                    <div class="dropdown-content">
                        <div class="sub-dropdown">
                            <a href="flats-in-faridabad.html">Flats in Faridabad – All Configurations</a>
                        </div>
                        <div class="sub-dropdown">
                            <a href="javascript:void(0)">Ongoing Projects <span class="sub-arrow">▸</span></a>
                            <div class="sub-dropdown-content">
                                <a href="3-bhk-flats-in-faridabad.html">3 BHK Flats in Faridabad – All Budgets</a>
                                <a href="4-bhk-flats-in-faridabad.html">Premium 4 BHK Flats in Faridabad</a>
                                <a href="4-bhk-flats-in-faridabad.html#projects">Emerald Heights · Sector 88 · 4 BHK</a>
                                <a href="runningprojects.html">Ongoing Group Housing Projects</a>
                                <a href="aanandam-residency-sector-89-faridabad.html">Aanandam Residency – Sector 89</a>
                                <a href="tarang-atlantis-sector-31-faridabad.html">Tarang Atlantis – Sector 31 (3 &amp; 4 BHK + Resale)</a>
                                <a href="klj-imperial-b10-sector-77-faridabad.html">KLJ The Imperial B10 · Sector 77 · Ready to Move</a>
                                <a href="emerald-sector-87-faridabad.html">Emerald Low-Rise · Sector 87 · MDPS Side</a>
                                <a href="upcoming-emerald-high-rise-2bhk-3bhk.html">Emerald Highrise · Sector 97</a>
                            </div>
                        </div>

                        <div class="sub-dropdown">
                            <a href="javascript:void(0)">Affordable Projects <span class="sub-arrow">▸</span></a>
                            <div class="sub-dropdown-content">
                                <a href="true-habitat.html">Affordable Flats – True Habitat</a>
                                <a href="sohaolivehomes.html">Soha Olive Homes</a>
                                <a href="soha-olivehomes-draw-result.html">Soha Olive Homes Draw Result</a>
                                <a href="compare.html">Advitya / Olive Homes Comparison</a>
                                <a href="adore-legend-ii-sector-119-faridabad.html">Adore Legend-II – Sector 119 (3 BHK MQ)</a>
                                <a href="adore-legend-v-sector-119-faridabad.html">Adore Legend V – Sector 119</a>
                                <a href="dreamscape-affordable-project.html">DREAMSCAPE · Sector 112 · HRERA 4396</a>
                            </div>
                        </div>

                        <div class="sub-dropdown">
                            <a href="javascript:void(0)">Upcoming Projects <span class="sub-arrow">▸</span></a>
                            <div class="sub-dropdown-content">
                                <a href="emerald-sector-87-faridabad.html">Emerald Low-Rise Sector 87</a>
                                <a href="upcoming-emerald-high-rise-2bhk-3bhk.html">Emerald High Rise – Sector 97</a>
                                <a href="dreamscape-affordable-project.html">DREAMSCAPE – Affordable Housing</a>
                            </div>
                        </div>
                    </div>
                </li>
                
                <li class="dropdown">
                    <a href="javascript:void(0)" class="dropbtn">Education ▾</a>
                    <div class="dropdown-content education-dropdown">
                        <div class="sub-dropdown">
                            <a href="javascript:void(0)">RERA & Project Verification <span class="sub-arrow">▸</span></a>
                            <div class="sub-dropdown-content">
                                <a href="rera-guide-faridabad.html">RERA Guide for Buyers</a>
                                <a href="rera-project-watch.html">RERA Project Watch</a>
                                <a href="rera-master-database.html">RERA Master Database</a>
                                <a href="rera-reconciliation-dashboard.html">HRERA Reconciliation Dashboard</a>
                                <a href="rera-project-promoter.html">RERA Project Promoter Directory</a>
                                <a href="rera-approved-watch.html">RERA Approved Watch</a>
                                <a href="pre-rera-project-watch.html">Pre-RERA Project Watch</a>
                                <a href="applied-process-watch.html">Applied / In-Process Watch</a>
                                <a href="applied-no-action-watch.html">Applied / No Action Watch</a>
                                <a href="rejected-rehearing-watch.html">Rejected / Rehearing Watch</a>
                            </div>
                        </div>
                        <div class="sub-dropdown">
                            <a href="javascript:void(0)">Master Plan 2031 & Maps <span class="sub-arrow">▸</span></a>
                            <div class="sub-dropdown-content">
                                <a href="faridabad-master-plan-2031.html">Faridabad Master Plan 2031</a>
                                <a href="faridabad-map-video-education.html">Faridabad Map & Video Education</a>
                                <a href="faridabad-live-distance-assistant.html">Live Distance & Connectivity Assistant</a>
                            </div>
                        </div>
                        <div class="sub-dropdown">
                            <a href="javascript:void(0)">Property Basics & Buying Guides <span class="sub-arrow">▸</span></a>
                            <div class="sub-dropdown-content">
                                <a href="freehold-vs-leasehold-property.html">Freehold vs Leasehold</a>
                                <a href="oc-vs-cc-property.html">OC vs CC Explained</a>
                                <a href="plots-in-faridabad.html">Plots in Faridabad · Research Guide</a>
                                <a href="plot-buying-checklist-haryana.html">Plot Buying Checklist</a>
                                <a href="property-documents-guide-haryana.html">Property Documents Checklist</a>
                                <a href="ddjay-plots-haryana-guide.html">DDJAY Plot Guide</a>
                                <a href="djday-plots-haryana-guide.html">DDJAY Plot Guide (Alternate URL)</a>
                                <a href="affordable-vs-regular-housing-haryana.html">Affordable vs Regular Housing</a>
                                <a href="faridabad-vs-noida-greater-noida-property-investment.html">Faridabad vs Noida vs Greater Noida</a>
                            </div>
                        </div>
                        <div class="sub-dropdown">
                            <a href="javascript:void(0)">Sector Guides & Connectivity <span class="sub-arrow">▸</span></a>
                            <div class="sub-dropdown-content">
                                <a href="property-in-sector-97-faridabad.html">Sector 97 Property Guide</a>
                                <a href="sector-80-faridabad-property.html">Sector 80 Property Guide</a>
                                <a href="sector-81-faridabad-property.html">Sector 81 Property Guide</a>
                            </div>
                        </div>
                        <div class="sub-dropdown">
                            <a href="javascript:void(0)">Draw Results & Allotment <span class="sub-arrow">▸</span></a>
                            <div class="sub-dropdown-content">
                                <a href="anantya-draw-result-2026.html">True Habitat Anantya Draw Result</a>
                                <a href="soha-olivehomes-draw-result.html">Soha Olive Homes Draw Result</a>
                            </div>
                        </div>
                        <div class="sub-dropdown">
                            <a href="javascript:void(0)">Videos, Updates & Project Resources <span class="sub-arrow">▸</span></a>
                            <div class="sub-dropdown-content">
                                <a href="video.html">Property Videos</a>
                                <a href="up.html">Property Updates</a>
                                <a href="mdps.html">MDPS</a>
                                <a href="emerald1.html">Emerald Project Information</a>
                                <a href="dameera1.html">DaMeera City Additional Information</a>
                                <a href="gulmohar-maple.html">Emerald Gulmohar & Maple</a>
                                <a href="townfit-project.html">Townfit Project</a>
                                <a href="silicon-valley-project.html">Silicon Valley Project</a>
                                <a href="mansha-senior-living-sector-119-faridabad.html">Mansha Senior Living</a>
                                <a href="bptp-skynest-sector-80-faridabad.html">BPTP SkyNest Sector 80</a>
                                <a href="adore-legend-2-location-review-pros-cons-form-guide.html">Adore Legend-II: Location, Pros & Cons</a>
                                <a href="adore-legend-ii-sector-119-brochure.html">Adore Legend-II Brochure</a>
                            </div>
                        </div>
                    </div>
                </li>
                <li class="dropdown">
<a href="javascript:void(0)" class="dropbtn">Locations ▾</a>
<div class="dropdown-content">
<a href="sector-80-faridabad-property.html">Sector 80 – Ground View</a>
<a href="sector-81-faridabad-property.html">Sector 81 – Ground View</a>
<a href="property-in-sector-97-faridabad.html">Sector 97 – Ground View</a>
</div>
</li>
<li><a href="https://youtube.com/@apkaapnapropertyadvisor" target="_blank" rel="noopener noreferrer">YouTube</a></li>

                                <li><a href="about.html">About Us</a></li>
            </ul>

            <button id="pwa-install-btn">
                <span>📥</span> Install App
            </button>
            <button class="mobile-menu-btn" id="mobile-menu-btn" aria-label="Open navigation menu" aria-expanded="false">☰</button>
        </div>
    </nav>
    <div class="mobile-menu-panel" id="mobile-menu-panel" aria-label="Mobile navigation">
        <a href="index.html">🏠 Home</a>
        <a href="flats-in-faridabad.html">🏠 Flats in Faridabad – All Homes</a>
        <a href="3-bhk-flats-in-faridabad.html">🏠 3 BHK Flats in Faridabad</a>
        <a href="4-bhk-flats-in-faridabad.html">✨ Premium 4 BHK Flats in Faridabad</a>
        <a href="tarang-atlantis-sector-31-faridabad.html">🚇 Tarang Atlantis – Sector 31</a>
        <a href="klj-imperial-b10-sector-77-faridabad.html">🏙️ KLJ The Imperial B10 · Sector 77</a>
        <a href="emerald-sector-87-faridabad.html">🏢 Emerald Low-Rise · Sector 87 · MDPS Side</a>
        <a href="upcoming-emerald-high-rise-2bhk-3bhk.html">🏙️ Emerald Highrise · Sector 97</a>
        <a href="4-bhk-flats-in-faridabad.html#projects">✨ Emerald Heights · Sector 88 · 4 BHK</a>
        <a href="dreamscape-affordable-project.html">🏠 DREAMSCAPE · Sector 112 · Affordable</a>
        <a href="gulmohar-maple.html">🌳 Emerald Gulmohar · Sector 97 Plots</a>
        <a href="townfit-project.html">🌳 Townfit 70 · Sector 70 Plots</a>
        <a href="dameera.html">🌳 DaMeera City · Sector 121 Plots</a>
        <a href="bhumika-the-mayfair-sector-114-faridabad-plots.html">🌳 Bhumika – The Mayfair · Sector 114</a>
        <a href="emerald-sector-97-faridabad-plots.html">🌳 Emerald Gardenia · Sector 97</a>
        <a href="107th-avenue-sector-107-faridabad-plots.html">🌳 107th Avenue · Sector 107</a>
        <a href="advitya-puram-industrial-plots-sohna.html">🏭 Advitya Puram · Industrial Plots</a>
        <a href="emerald-sector-109a-faridabad-plots.html">🟡 Upcoming · Emerald Sector 109A</a>
        <details class="mobile-education-links">
            <summary style="color:#f8fafc;padding:11px 8px;font-weight:700;cursor:pointer">📚 Education & Research — Browse by Topic</summary>
            <details class="mobile-education-group">
                <summary>🟢 RERA & Project Verification</summary>
                <a href="rera-guide-faridabad.html">RERA Guide for Buyers</a>
                <a href="rera-project-watch.html">RERA Project Watch</a>
                <a href="rera-master-database.html">RERA Master Database</a>
                <a href="rera-reconciliation-dashboard.html">HRERA Reconciliation Dashboard</a>
                <a href="rera-project-promoter.html">RERA Project Promoter Directory</a>
                <a href="rera-approved-watch.html">RERA Approved Watch</a>
                <a href="pre-rera-project-watch.html">Pre-RERA Project Watch</a>
                <a href="applied-process-watch.html">Applied / In-Process Watch</a>
                <a href="applied-no-action-watch.html">Applied / No Action Watch</a>
                <a href="rejected-rehearing-watch.html">Rejected / Rehearing Watch</a>
            </details>
            <details class="mobile-education-group">
                <summary>🗺️ Master Plan 2031 & Maps</summary>
                <a href="faridabad-master-plan-2031.html">Faridabad Master Plan 2031</a>
                <a href="faridabad-map-video-education.html">Faridabad Map & Video Education</a>
                <a href="faridabad-live-distance-assistant.html">Live Distance & Connectivity Assistant</a>
            </details>
            <details class="mobile-education-group">
                <summary>📘 Property Basics & Buying Guides</summary>
                <a href="freehold-vs-leasehold-property.html">Freehold vs Leasehold</a>
                <a href="oc-vs-cc-property.html">OC vs CC Explained</a>
                <a href="plot-buying-checklist-haryana.html">Plot Buying Checklist</a>
                <a href="property-documents-guide-haryana.html">Property Documents Checklist</a>
                <a href="ddjay-plots-haryana-guide.html">DDJAY Plot Guide</a>
                <a href="djday-plots-haryana-guide.html">DDJAY Plot Guide (Alternate URL)</a>
                <a href="affordable-vs-regular-housing-haryana.html">Affordable vs Regular Housing</a>
                <a href="faridabad-vs-noida-greater-noida-property-investment.html">Faridabad vs Noida vs Greater Noida</a>
            </details>
            <details class="mobile-education-group">
                <summary>📍 Sector Guides & Connectivity</summary>
                <a href="property-in-sector-97-faridabad.html">Sector 97 Property Guide</a>
                <a href="sector-80-faridabad-property.html">Sector 80 Property Guide</a>
                <a href="sector-81-faridabad-property.html">Sector 81 Property Guide</a>
            </details>
            <details class="mobile-education-group">
                <summary>🎯 Draw Results & Allotment</summary>
                <a href="anantya-draw-result-2026.html">True Habitat Anantya Draw Result</a>
                <a href="soha-olivehomes-draw-result.html">Soha Olive Homes Draw Result</a>
            </details>
            <details class="mobile-education-group">
                <summary>🎥 Videos, Updates & Project Resources</summary>
                <a href="video.html">Property Videos</a>
                <a href="up.html">Property Updates</a>
                <a href="mdps.html">MDPS</a>
                <a href="emerald1.html">Emerald Project Information</a>
                <a href="dameera1.html">DaMeera City Additional Information</a>
                <a href="gulmohar-maple.html">Emerald Gulmohar & Maple</a>
                <a href="townfit-project.html">Townfit Project</a>
                <a href="silicon-valley-project.html">Silicon Valley Project</a>
                <a href="mansha-senior-living-sector-119-faridabad.html">Mansha Senior Living</a>
                <a href="bptp-skynest-sector-80-faridabad.html">BPTP SkyNest Sector 80</a>
                <a href="adore-legend-2-location-review-pros-cons-form-guide.html">Adore Legend-II: Location, Pros & Cons</a>
                <a href="adore-legend-ii-sector-119-brochure.html">Adore Legend-II Brochure</a>
            </details>
        </details>
        <a href="runningprojects.html">🏗️ Ongoing Group Housing Projects</a>
        <a href="tarang-atlantis-sector-31-faridabad.html">✨ Tarang Atlantis – Sector 31 (3 &amp; 4 BHK)</a>
        <a href="aanandam-residency-sector-89-faridabad.html">🏙️ Aanandam Residency – Sector 89</a>
        <a href="true-habitat.html">🏠 Affordable Flats – True Habitat</a>
        <a href="sohaolivehomes.html">🏠 Soha Olive Homes</a>
        <a href="soha-olivehomes-draw-result.html">🎯 Soha Olive Homes Draw Result</a>
        <a href="adore-legend-ii-sector-119-faridabad.html">🏠 Adore Legend-II – Sector 119 (3 BHK MQ)</a>
        <a href="adore-legend-v-sector-119-faridabad.html">🏙️ Adore Legend V – Sector 119</a>
        <a href="dreamscape-affordable-project.html">🏠 DREAMSCAPE – Affordable Housing</a>
        <a href="compare.html">⚖️ Advitya / Olive Homes Comparison</a>
        <a href="upcoming-emerald-high-rise-2bhk-3bhk.html">🚀 Emerald High Rise – Sector 97</a>
        <details class="mobile-education-links">
            <summary style="color:#f8fafc;padding:11px 8px;font-weight:700;cursor:pointer">🌳 Plots</summary>
            <a href="dameera.html">🌳 DaMeera City</a>
            <a href="bhumika-the-mayfair-sector-114-faridabad-plots.html">🏡 Bhumika – The Mayfair · Sector 114</a>
            <a href="107th-avenue-sector-107-faridabad-plots.html">🌳 107th Avenue – Sector 107 Plots</a>
            <a href="gulmohar-maple.html">🏘️ GulMohar / Maple</a>
            <a href="emerald-sector-97-faridabad-plots.html">🌳 EMERALD GARDENIA – Sector 97 Plots</a>
        </details>
        <details class="mobile-education-links">
            <summary style="color:#f8fafc;padding:11px 8px;font-weight:700;cursor:pointer">🏭 Industrial Plots</summary>
            <a href="advitya-puram-industrial-plots-sohna.html">Advitya Puram – Industrial Plots, Sohna</a>
        </details>



        <a href="upcoming-emerald-high-rise-2bhk-3bhk.html">🏙️ Emerald High Rise – Sector 97</a>


        <a href="bptp-skynest-sector-80-faridabad.html">☁️ BPTP Skynest Sector 80</a>
        <a href="property-in-sector-97-faridabad.html">📍 Sector 97 Ground View</a>
        <a href="sector-80-faridabad-property.html">📍 Sector 80 Ground View</a>
        <a href="sector-81-faridabad-property.html">📍 Sector 81 Ground View</a>
        <a href="property-documents-guide-haryana.html">📚 Property Buying Documents Checklist</a>
        <a href="rera-project-watch.html">🟢 RERA Project Watch</a>
        <a href="rera-reconciliation-dashboard.html">📊 HRERA Reconciliation Dashboard</a>
        <a href="pre-rera-project-watch.html">🟠 Applied for RERA / Pre-RERA Project Watch</a>
        <a href="rera-guide-faridabad.html">📘 RERA Guide</a>
        <a href="freehold-vs-leasehold-property.html">🏷️ Freehold vs Leasehold</a>
        <a href="faridabad-vs-noida-greater-noida-property-investment.html">⚖️ Faridabad vs Noida vs Greater Noida</a>
        <a href="plot-buying-checklist-haryana.html">✅ Plot Buying Checklist</a>
        <a href="oc-vs-cc-property.html">📄 OC vs CC</a>
        <a href="ddjay-plots-haryana-guide.html">🏘️ DDJAY Plot Guide</a>
        <a href="affordable-vs-regular-housing-haryana.html">🏠 Affordable vs Regular Housing</a>
                <a href="https://youtube.com/@apkaapnapropertyadvisor" target="_blank" rel="noopener noreferrer">▶️ YouTube Channel</a>
        <a href="about.html">ℹ️ About Us</a>
    </div>

    <style>
        .fmp-channel-strip{display:flex;align-items:center;justify-content:center;gap:12px;flex-wrap:wrap;padding:10px 16px;background:linear-gradient(100deg,#064e3b,#065f46);color:#ecfdf5;text-align:center;font:600 13px/1.4 -apple-system,BlinkMacSystemFont,"Segoe UI",Arial,sans-serif;border-bottom:1px solid #34d399}
        .fmp-channel-strip strong{color:#fff;font-weight:900}
        .fmp-channel-strip .fmp-channel-btn{display:inline-flex;align-items:center;justify-content:center;padding:8px 15px;border-radius:999px;background:#25d366;color:#fff;text-decoration:none;font-weight:900;white-space:nowrap}
        .fmp-channel-strip .fmp-group-btn{display:inline-flex;align-items:center;justify-content:center;padding:8px 13px;border:1px solid #a7f3d0;border-radius:999px;color:#ecfdf5;text-decoration:none;font-weight:800;white-space:nowrap}
        .fmp-channel-strip a:focus-visible{outline:3px solid #fff;outline-offset:3px}
        @media(max-width:600px){.fmp-channel-strip{gap:7px;padding:9px 10px;font-size:11px}.fmp-channel-strip .fmp-channel-btn,.fmp-channel-strip .fmp-group-btn{padding:7px 10px;font-size:11px}}
    </style>
    <div class="fmp-channel-strip" role="region" aria-label="WhatsApp property updates">
        <span>📢 <strong>Get Faridabad property updates first</strong> — new launches, prices &amp; project news</span>
        <a class="fmp-channel-btn" href="https://whatsapp.com/channel/0029Vb7cMSv8fewwCtHsRn02" target="_blank" rel="noopener noreferrer" aria-label="Follow Faridabad Property Advisor WhatsApp Channel">★ Follow WhatsApp Channel</a>
        <a class="fmp-group-btn" href="https://chat.whatsapp.com/EQy91TElgK478ARjLKWriF?s=cl&p=a&iam=2" target="_blank" rel="noopener noreferrer" aria-label="Join Upcoming Projects WhatsApp Group">Join Group</a>
    </div>

    <div class="news-ticker">
        <marquee scrollamount="5">🆕 EMERALD SECTOR 97: Upcoming Sector 97! Luxury 2 BHK 1100 sq ft & 3 BHK 1500 sq ft Floors. 📞 98188 11971</marquee>
    </div>
`;

// Inject HTML into DOM
document.addEventListener("DOMContentLoaded", function() {
    let menuPlaceholder = document.getElementById("global-menu-placeholder");
    if (menuPlaceholder) {
        menuPlaceholder.innerHTML = globalMenuHTML;
        
        // Initialize PWA Installation Logic after HTML is injected
        initPWA();
        const mobileBtn = document.getElementById('mobile-menu-btn');
        const mobilePanel = document.getElementById('mobile-menu-panel');
        if (mobileBtn && mobilePanel) {
            mobileBtn.addEventListener('click', function() {
                const open = mobilePanel.classList.toggle('open');
                mobileBtn.setAttribute('aria-expanded', String(open));
                mobileBtn.textContent = open ? '✕' : '☰';
            });
            mobilePanel.querySelectorAll('a').forEach(function(link) {
                link.addEventListener('click', function() {
                    mobilePanel.classList.remove('open');
                    mobileBtn.setAttribute('aria-expanded', 'false');
                    mobileBtn.textContent = '☰';
                });
            });
        }
    }
});

// --- PWA Installation Logic Engine ---
function initPWA() {
    let deferredPrompt;
    const installBtn = document.getElementById('pwa-install-btn');

    window.addEventListener('beforeinstallprompt', (e) => {
        // Prevent default browser banner
        e.preventDefault();
        // Store the event so it can be triggered later
        deferredPrompt = e;
        // Show the install button in the navbar
        if (installBtn) {
            installBtn.style.display = 'flex';
        }
    });

    if (installBtn) {
        installBtn.addEventListener('click', async () => {
            if (!deferredPrompt) return;
            
            // Show the prompt
            deferredPrompt.prompt();
            
            // Wait for user response
            const { outcome } = await deferredPrompt.userChoice;
            console.log(`User response to install prompt: ${outcome}`);
            
            // Clear the prompt (can only be used once)
            deferredPrompt = null;
            
            // Hide the button
            installBtn.style.display = 'none';
        });
    }

    // Hide button if successfully installed
    window.addEventListener('appinstalled', (evt) => {
        console.log('PWA was successfully installed.');
        if (installBtn) {
            installBtn.style.display = 'none';
        }
    });
}
