{
  "brand": {
    "name": "THIRD EYE SCENICS",
    "tagline": "DRONE CINEMATOGRAPHY",
    "voice": [
      "premium film-studio",
      "aerial documentary",
      "modern technology",
      "automotive-campaign polish",
      "minimal, severe, atmospheric"
    ],
    "non_negotiables": [
      "Not a conventional portfolio/landing/SaaS template",
      "No fake stats/testimonials/awards/logos",
      "No neon/gaming aesthetics",
      "No purple AI gradients",
      "No generic icon-card grids",
      "No excessive rounded cards or blob shapes",
      "Motion must feel like camera choreography + editorial cuts (not repetitive fade-ins)"
    ],
    "primary_conversion": {
      "action": "WhatsApp booking",
      "cta_label": "BOOK A DRONE SHOOT",
      "prefill_message": "Hi THIRD EYE SCENICS — I’d like to book a drone shoot. Project type: __. Location: __. Date: __. Budget range: __. Please share availability and a quote."
    }
  },

  "information_architecture": {
    "type": "single-page continuous cinematic flight",
    "sections_in_order": [
      "DARKNESS (prelude)",
      "AWAKENING (brand lockup + hero copy)",
      "TAKEOFF (scroll-driven drone lift)",
      "ASCENT (altitude + atmosphere)",
      "DISCOVERY (first proof of craft)",
      "SHOWREEL (full-bleed video)",
      "FLY THROUGH THE SCENICS (signature 3D corridor + floating frames)",
      "SERVICES (typographic, cinematic)",
      "EQUIPMENT (DJI Mini 5 Pro)",
      "ABOUT NAGENDRA",
      "BOOK A SHOOT (WhatsApp)",
      "LANDING (footer)"
    ],
    "overlay_navigation": {
      "pattern": "full-screen cinematic nav overlay",
      "items": [
        "Home",
        "Showreel",
        "Work",
        "Fly Through",
        "Services",
        "Equipment",
        "About",
        "Book"
      ]
    },
    "work_categories": [
      "Weddings",
      "Real Estate",
      "Businesses",
      "Events",
      "Commercial",
      "Films & Music",
      "Travel & Tourism",
      "Construction",
      "Agriculture",
      "Corporate",
      "Social Media"
    ]
  },

  "design_tokens": {
    "color_system": {
      "mode": "dark (atmospheric)",
      "notes": [
        "Use solid colors for reading areas; gradients only as subtle section atmospheres (<=20% viewport).",
        "Accents: extremely restrained cinematic red only for active states, tiny separators, and critical CTA emphasis.",
        "Avoid pure #000; use obsidian/graphite mixes for depth."
      ],
      "css_custom_properties": {
        ":root": {
          "--bg": "222 28% 5%",
          "--bg-2": "222 22% 7%",
          "--panel": "220 18% 9%",
          "--panel-2": "220 16% 11%",
          "--text": "210 20% 96%",
          "--text-2": "215 14% 78%",
          "--muted": "215 12% 62%",
          "--border": "220 14% 18%",
          "--border-2": "220 12% 24%",
          "--silver": "210 10% 86%",
          "--highlight": "210 18% 98%",
          "--blue-ink": "214 34% 18%",
          "--blue-haze": "214 28% 14%",
          "--accent-red": "355 78% 52%",
          "--accent-red-2": "355 70% 42%",
          "--focus": "210 18% 92%",
          "--success": "160 52% 42%",
          "--warning": "38 92% 56%",
          "--danger": "355 78% 52%",
          "--shadow": "0 0% 0%"
        },
        ".dark": {
          "--background": "var(--bg)",
          "--foreground": "var(--text)",
          "--card": "var(--panel)",
          "--card-foreground": "var(--text)",
          "--popover": "var(--panel)",
          "--popover-foreground": "var(--text)",
          "--primary": "var(--highlight)",
          "--primary-foreground": "222 28% 5%",
          "--secondary": "var(--panel-2)",
          "--secondary-foreground": "var(--text)",
          "--muted": "var(--panel-2)",
          "--muted-foreground": "var(--muted)",
          "--accent": "var(--panel-2)",
          "--accent-foreground": "var(--text)",
          "--destructive": "var(--danger)",
          "--destructive-foreground": "210 20% 96%",
          "--border": "var(--border)",
          "--input": "var(--border)",
          "--ring": "var(--focus)",
          "--radius": "0.75rem"
        }
      },
      "allowed_gradients": {
        "hero_atmosphere_only": [
          "radial-gradient(1200px 600px at 60% 20%, rgba(120,160,210,0.14), rgba(0,0,0,0) 60%)",
          "linear-gradient(180deg, rgba(10,12,16,0.92) 0%, rgba(10,12,16,0.55) 35%, rgba(10,12,16,0.92) 100%)"
        ],
        "section_haze_overlay": [
          "radial-gradient(900px 500px at 30% 10%, rgba(90,130,180,0.10), rgba(0,0,0,0) 55%)"
        ]
      },
      "red_accent_usage": {
        "allowed": [
          "active nav indicator dot",
          "tiny 1px separators",
          "CTA underline on hover",
          "progress/scroll cue",
          "video play state",
          "form error emphasis"
        ],
        "not_allowed": [
          "large backgrounds",
          "big gradients",
          "full buttons filled with red (except micro badge or tiny icon)"
        ]
      }
    },

    "typography": {
      "google_fonts": {
        "display": {
          "family": "EB Garamond",
          "weights": ["400", "500", "600"],
          "usage": "Hero headline + section titles (cinematic/editorial)"
        },
        "body": {
          "family": "Space Grotesk",
          "weights": ["400", "500", "600"],
          "usage": "UI, nav, captions, service lists"
        },
        "mono": {
          "family": "Azeret Mono",
          "weights": ["400", "500"],
          "usage": "Timecodes, coordinates, technical labels (DJI specs)"
        }
      },
      "type_scale_tailwind": {
        "h1": "text-4xl sm:text-5xl lg:text-6xl",
        "h2": "text-base md:text-lg",
        "body": "text-sm md:text-base",
        "small": "text-xs"
      },
      "letter_spacing": {
        "display": "tracking-[-0.02em]",
        "ui": "tracking-[-0.01em]",
        "caps_labels": "tracking-[0.18em] uppercase"
      },
      "stylistic_rules": [
        "Use EB Garamond for big statements; keep UI in Space Grotesk for modern tech feel.",
        "Use ALL CAPS sparingly for chapter labels (DARKNESS / TAKEOFF / etc.).",
        "Avoid heavy text shadows; rely on contrast and subtle haze overlays."
      ]
    },

    "spacing_grid": {
      "layout": {
        "max_width": "max-w-[1200px]",
        "gutters": "px-5 sm:px-8 lg:px-12",
        "section_padding": "py-20 sm:py-28 lg:py-36",
        "vertical_rhythm": "Use 2–3x more spacing than typical; prefer breathing room over dense content."
      },
      "grid_patterns": {
        "editorial_split": "grid grid-cols-1 lg:grid-cols-12 gap-10",
        "bento_media": "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-4",
        "services": "grid grid-cols-1 md:grid-cols-2 gap-10"
      }
    },

    "radius_shadow": {
      "radius": {
        "cards": "rounded-xl",
        "media_frames": "rounded-2xl",
        "buttons": "rounded-lg"
      },
      "shadows": {
        "soft": "shadow-[0_20px_60px_rgba(0,0,0,0.55)]",
        "frame": "shadow-[0_0_0_1px_rgba(255,255,255,0.06),0_30px_80px_rgba(0,0,0,0.65)]"
      },
      "borders": {
        "hairline": "border border-white/10",
        "hairline_strong": "border border-white/15"
      }
    }
  },

  "layout_art_direction": {
    "global": {
      "background": [
        "Base: obsidian solid",
        "Add subtle noise overlay (CSS) across entire site",
        "Use occasional haze gradients behind hero/transition moments only"
      ],
      "noise_css": {
        "implementation": "Add a fixed pseudo-element overlay with mix-blend-mode: overlay; opacity 0.06–0.10; pointer-events none.",
        "snippet": ".noise::before{content:'';position:fixed;inset:0;background-image:url('data:image/svg+xml;utf8,<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"160\" height=\"160\"><filter id=\"n\"><feTurbulence type=\"fractalNoise\" baseFrequency=\"0.9\" numOctaves=\"3\" stitchTiles=\"stitch\"/></filter><rect width=\"160\" height=\"160\" filter=\"url(%23n)\" opacity=\"0.35\"/></svg>');mix-blend-mode:overlay;opacity:.08;z-index:50;pointer-events:none;}"
      }
    },

    "section_by_section": {
      "hero_webgl_takeoff": {
        "goal": "Immediate WOW: near-darkness reveals drone + volumetric atmosphere; scroll triggers takeoff.",
        "composition": [
          "Full-bleed WebGL canvas behind minimal UI chrome",
          "Top-left brand lockup; bottom-left chapter label + scroll cue",
          "Right side: minimal CTA cluster (Book / Showreel)"
        ],
        "ui_overlay": {
          "brand_lockup": "THIRD EYE SCENICS (EB Garamond) + DRONE CINEMATOGRAPHY (Space Grotesk caps)",
          "hero_copy": [
            "SEE THE WORLD FROM ANOTHER PERSPECTIVE",
            "CINEMATIC AERIALS. ELEVATED."
          ],
          "scroll_cue": "A thin vertical line with a moving red tick (2–3px)"
        },
        "mobile_adaptation": [
          "Reduce postprocessing; keep fog + DOF minimal",
          "Move CTA to bottom sticky bar (Book + Showreel)",
          "Use shorter hero copy lines; avoid covering center of canvas"
        ],
        "fallback": {
          "when": "prefers-reduced-motion OR low-end device tier OR WebGL unsupported",
          "what": "Use a full-bleed cinematic video loop or still image with subtle parallax (no heavy shaders)."
        }
      },

      "showreel": {
        "goal": "Full-bleed proof of craft; feels like a film trailer drop.",
        "layout": "Full-bleed video with minimal controls; overlay timecode + title.",
        "details": [
          "Use AspectRatio component for consistent framing",
          "Add a ‘PLAY SHOWREEL’ button that triggers modal dialog with video",
          "Add subtle vignette overlay (CSS)"
        ]
      },

      "work_selected_scenics": {
        "goal": "Category-driven credibility without fake claims.",
        "layout": "Editorial list + hover-reveal media strip (desktop); stacked cards (mobile).",
        "interaction": [
          "Hover on category reveals a preview frame sliding in from right",
          "Click opens Dialog lightbox with gallery carousel"
        ]
      },

      "fly_through_3d_corridor": {
        "goal": "Signature moment: floating media frames in a 3D corridor; scroll moves camera.",
        "layout": [
          "WebGL corridor as background",
          "DOM ‘floating frames’ anchored to scroll positions (or rendered in 3D as planes)",
          "Each frame opens a category gallery"
        ],
        "micro_interactions": [
          "Frame hover: slight tilt + specular highlight sweep",
          "On click: frame expands via clip-path to full-screen modal"
        ]
      },

      "services": {
        "goal": "Cinematic typographic treatments; no icon grid.",
        "layout": "Two-column: left big serif title; right stacked service lines with separators.",
        "services_list": [
          "Drone Cinematography",
          "Real Estate Aerials",
          "Wedding Films & Reels",
          "Business Promos",
          "Events Coverage",
          "Cinematic Reels & Films"
        ]
      },

      "equipment_dji_mini_5_pro": {
        "goal": "Tech credibility; premium product-sheet vibe.",
        "layout": "Split: left product image; right specs in mono with subtle dividers.",
        "details": [
          "Use Tabs: Overview / Specs / Deliverables",
          "Use Separator hairlines",
          "Add ‘Request a Quote’ CTA"
        ]
      },

      "about": {
        "goal": "Human trust: Nagendra’s craft + location.",
        "layout": "Portrait/media left; editorial bio right; include location + Instagram link.",
        "copy_tone": "Short, confident, craft-focused. No exaggerated claims."
      },

      "booking": {
        "goal": "Fast conversion to WhatsApp.",
        "layout": "Minimal form-like panel (not real submit) + WhatsApp deep link.",
        "fields": [
          "Project type",
          "Location",
          "Date",
          "Budget range",
          "Notes"
        ],
        "cta": "Open WhatsApp with prefilled message assembled from fields"
      },

      "footer_landing": {
        "goal": "Landing sequence: calm, quiet, premium.",
        "layout": "Thin lines, small type, contact + socials; no big gradients.",
        "include": [
          "Madurai, Tamil Nadu",
          "WhatsApp number",
          "Instagram"
        ]
      }
    }
  },

  "components": {
    "component_path": {
      "shadcn_primary": [
        "/app/frontend/src/components/ui/button.jsx",
        "/app/frontend/src/components/ui/dialog.jsx",
        "/app/frontend/src/components/ui/sheet.jsx",
        "/app/frontend/src/components/ui/separator.jsx",
        "/app/frontend/src/components/ui/tabs.jsx",
        "/app/frontend/src/components/ui/carousel.jsx",
        "/app/frontend/src/components/ui/aspect-ratio.jsx",
        "/app/frontend/src/components/ui/scroll-area.jsx",
        "/app/frontend/src/components/ui/tooltip.jsx",
        "/app/frontend/src/components/ui/input.jsx",
        "/app/frontend/src/components/ui/textarea.jsx",
        "/app/frontend/src/components/ui/sonner.jsx"
      ],
      "custom_components_to_create_js": [
        "src/components/CinematicNavOverlay.js (Sheet-based full-screen nav)",
        "src/components/ChapterLabel.js (caps label + red tick)",
        "src/components/ShowreelModal.js (Dialog + AspectRatio)",
        "src/components/CategoryGalleryModal.js (Dialog + Carousel)",
        "src/components/WhatsAppCta.js (build wa.me link from fields)",
        "src/components/DeviceTier.js (detect low-end + reduced motion)",
        "src/components/NoiseOverlay.js (global noise layer)",
        "src/components/ScrollProgress.js (thin progress line + red tick)",
        "src/components/MediaFrame.js (floating frame with hover sheen)"
      ]
    },

    "button_system": {
      "variants": {
        "primary": {
          "intent": "Main CTA (Book)",
          "tailwind": "bg-white text-black hover:bg-white/90 focus-visible:ring-2 focus-visible:ring-white/70",
          "motion": "transition-colors duration-200"
        },
        "secondary": {
          "intent": "Showreel / Explore",
          "tailwind": "bg-white/10 text-white border border-white/15 hover:bg-white/14",
          "motion": "transition-colors duration-200"
        },
        "ghost": {
          "intent": "Nav items",
          "tailwind": "bg-transparent text-white/80 hover:text-white hover:bg-white/5",
          "motion": "transition-colors duration-200"
        }
      },
      "press_state": "active:scale-[0.98] (only on buttons, not globally)",
      "focus": "Always visible focus ring; never remove outline without replacement."
    },

    "forms": {
      "style": "Minimal, film-tool UI: hairline borders, subtle fill, mono labels.",
      "input_classes": "bg-white/5 border-white/10 text-white placeholder:text-white/35 focus:border-white/25 focus:ring-2 focus:ring-white/15",
      "validation": "Use red accent only for errors (text + 1px underline)."
    },

    "data_testid_policy": {
      "rule": "All interactive and key informational elements MUST include data-testid.",
      "examples": [
        "data-testid=\"nav-open-button\"",
        "data-testid=\"nav-overlay\"",
        "data-testid=\"showreel-play-button\"",
        "data-testid=\"category-weddings-open\"",
        "data-testid=\"whatsapp-booking-button\"",
        "data-testid=\"booking-project-type-input\"",
        "data-testid=\"gallery-modal\""
      ]
    }
  },

  "motion_system": {
    "principles": [
      "Motion = camera language: dolly, tilt, rack-focus, mask reveals.",
      "Never animate everything at once; stagger by narrative beats.",
      "Prefer clip-path wipes, opacity+blur reveals, and parallax depth over generic fades.",
      "Respect prefers-reduced-motion: disable scroll-tied camera; swap to static hero + simple transitions."
    ],
    "easing": {
      "standard": "cubic-bezier(0.22, 1, 0.36, 1)",
      "cut": "cubic-bezier(0.2, 0.8, 0.2, 1)",
      "micro": "cubic-bezier(0.16, 1, 0.3, 1)"
    },
    "durations_ms": {
      "micro": 180,
      "standard": 420,
      "chapter": 900
    },
    "scroll_stack": {
      "recommended": [
        "GSAP ScrollTrigger (already installed)",
        "Optional: Lenis smooth scroll (only if already present; otherwise skip to avoid complexity)",
        "Single RAF loop syncing WebGL + ScrollTrigger"
      ]
    },
    "hover_sheen_effect": {
      "css": ".sheen{position:relative;overflow:hidden}.sheen:after{content:'';position:absolute;inset:-40%;background:linear-gradient(120deg,transparent 30%,rgba(255,255,255,.14),transparent 70%);transform:translateX(-30%) rotate(12deg);opacity:0;transition:opacity 200ms ease, transform 700ms cubic-bezier(.22,1,.36,1)}.sheen:hover:after{opacity:1;transform:translateX(30%) rotate(12deg)}"
    }
  },

  "accessibility": {
    "requirements": [
      "WCAG AA contrast for all text",
      "Keyboard navigable overlay nav + modals",
      "Visible focus states",
      "Reduced motion support",
      "Video: provide captions track placeholder + mute by default"
    ],
    "reduced_motion": {
      "behavior": [
        "Disable scroll-driven camera choreography",
        "Replace with static hero still/video",
        "Keep only essential opacity transitions"
      ]
    }
  },

  "performance": {
    "rules": [
      "Lazy-load WebGL scenes (dynamic import) after first paint",
      "Device-tier effects: reduce fog samples/postprocessing on mobile",
      "Use compressed mp4/webm for showreel; poster image for LCP",
      "Use IntersectionObserver to pause WebGL when offscreen"
    ]
  },

  "image_urls": {
    "atmosphere_backgrounds": [
      {
        "url": "https://images.unsplash.com/photo-1580056613918-b10076bd4844?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjAzMjV8MHwxfHNlYXJjaHwxfHxhZXJpYWwlMjBsYW5kc2NhcGUlMjBjbG91ZHMlMjBjaW5lbWF0aWMlMjBkdXNrJTIwZHJvbmV8ZW58MHx8fGJsYWNrfDE3ODY5ODA5NzZ8MA&ixlib=rb-4.1.0&q=85",
        "category": "hero-fallback",
        "description": "Moody aerial valley + clouds; use as WebGL fallback poster"
      },
      {
        "url": "https://images.unsplash.com/photo-1482782931903-8965af4fda03?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjAzMjV8MHwxfHNlYXJjaHwzfHxhZXJpYWwlMjBsYW5kc2NhcGUlMjBjbG91ZHMlMjBjaW5lbWF0aWMlMjBkdXNrJTIwZHJvbmV8ZW58MHx8fGJsYWNrfDE3ODY5ODA5NzZ8MA&ixlib=rb-4.1.0&q=85",
        "category": "section-divider",
        "description": "Dark cloudscape; use as subtle parallax divider behind chapter label"
      }
    ],
    "equipment": [
      {
        "url": "https://images.pexels.com/photos/12436271/pexels-photo-12436271.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
        "category": "equipment-section",
        "description": "DJI drone in hand, dark background; placeholder for DJI Mini 5 Pro section"
      }
    ],
    "textures": [
      {
        "url": "https://images.pexels.com/photos/9665216/pexels-photo-9665216.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
        "category": "particles-overlay",
        "description": "Dust particles on black; optional overlay for subtle atmosphere (very low opacity)"
      }
    ]
  },

  "instructions_to_main_agent": [
    "Replace CRA starter App.css centering patterns; do NOT center the app container.",
    "Update index.css tokens to the cinematic dark palette above; set html/body to dark by default.",
    "Implement full-screen nav overlay using shadcn Sheet; add data-testid to open/close and each nav item.",
    "Hero: keep UI chrome minimal; ensure text never blocks the drone centerline on mobile.",
    "Showreel: use shadcn Dialog + AspectRatio; include poster image; add data-testid for play button and modal.",
    "Work categories: avoid icon cards; use typographic list + hover preview; click opens Dialog gallery.",
    "Booking: build WhatsApp deep link (wa.me) with prefilled message; add data-testid to each input and CTA.",
    "Motion: use GSAP ScrollTrigger for chapter transitions; avoid repetitive fade-ins; use clip-path wipes and mask reveals.",
    "Respect reduced motion: provide fallback hero and disable scroll camera choreography.",
    "All components are .js/.jsx (not .tsx)."
  ]
}

---

<General UI UX Design Guidelines>  
    - You must **not** apply universal transition. Eg: `transition: all`. This results in breaking transforms. Always add transitions for specific interactive elements like button, input excluding transforms
    - You must **not** center align the app container, ie do not add `.App { text-align: center; }` in the css file. This disrupts the human natural reading flow of text
   - NEVER: use AI assistant Emoji characters like`🤖🧠💭💡🔮🎯📚🎭🎬🎪🎉🎊🎁🎀🎂🍰🎈🎨🎰💰💵💳🏦💎🪙💸🤑📊📈📉💹🔢🏆🥇 etc for icons. Always use **FontAwesome cdn** or **lucid-react** library already installed in the package.json

 **GRADIENT RESTRICTION RULE**
NEVER use dark/saturated gradient combos (e.g., purple/pink) on any UI element.  Prohibited gradients: blue-500 to purple 600, purple 500 to pink-500, green-500 to blue-500, red to pink etc
NEVER use dark gradients for logo, testimonial, footer etc
NEVER let gradients cover more than 20% of the viewport.
NEVER apply gradients to text-heavy content or reading areas.
NEVER use gradients on small UI elements (<100px width).
NEVER stack multiple gradient layers in the same viewport.

**ENFORCEMENT RULE:**
    • Id gradient area exceeds 20% of viewport OR affects readability, **THEN** use solid colors

**How and where to use:**
   • Section backgrounds (not content backgrounds)
   • Hero section header content. Eg: dark to light to dark color
   • Decorative overlays and accent elements only
   • Hero section with 2-3 mild color
   • Gradients creation can be done for any angle say horizontal, vertical or diagonal

- For AI chat, voice application, **do not use purple color. Use color like light green, ocean blue, peach orange etc**

</Font Guidelines>

- Every interaction needs micro-animations - hover states, transitions, parallax effects, and entrance animations. Static = dead. 
   
- Use 2-3x more spacing than feels comfortable. Cramped designs look cheap.

- Subtle grain textures, noise overlays, custom cursors, selection states, and loading animations: separates good from extraordinary.
   
- Before generating UI, infer the visual style from the problem statement (palette, contrast, mood, motion) and immediately instantiate it by setting global design tokens (primary, secondary/accent, background, foreground, ring, state colors), rather than relying on any library defaults. Don't make the background dark as a default step, always understand problem first and define colors accordingly
    Eg: - if it implies playful/energetic, choose a colorful scheme
           - if it implies monochrome/minimal, choose a black–white/neutral scheme

**Component Reuse:**
	- Prioritize using pre-existing components from src/components/ui when applicable
	- Create new components that match the style and conventions of existing components when needed
	- Examine existing components to understand the project's component patterns before creating new ones

**IMPORTANT**: Do not use HTML based component like dropdown, calendar, toast etc. You **MUST** always use `/app/frontend/src/components/ui/ ` only as a primary components as these are modern and stylish component

**Best Practices:**
	- Use Shadcn/UI as the primary component library for consistency and accessibility
	- Import path: ./components/[component-name]

**Export Conventions:**
	- Components MUST use named exports (export const ComponentName = ...)
	- Pages MUST use default exports (export default function PageName() {...})

**Toasts:**
  - Use `sonner` for toasts"
  - Sonner component are located in `/app/src/components/ui/sonner.tsx`

Use 2–4 color gradients, subtle textures/noise overlays, or CSS-based noise to avoid flat visuals.
</General UI UX Design Guidelines>
