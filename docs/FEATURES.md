# Feature reference

## Startup and layout

index.html contains metadata, external font links, and the React mount point. src/main.tsx starts React StrictMode and loads global styles. App owns consultation state and renders Header, PageContent, Footer, the modal, and back-to-top. PageContent is an exhaustive map of canonical page IDs to components.

Imports beginning with @/ point to src/. Both Vite and TypeScript configure the same alias. Shared content is plain data; page sections own presentation; inquiry behavior stays inside its feature folder.

## Navigation and animations

The application is a hash-routed static site. Its canonical pages are home, about, ship-management, maritime-trading, marine-services, and contact. resolveHash also recognizes why-seawise as About's section anchor and core-services as Home's section anchor. Empty or unknown hashes resolve to Home.

useHashNavigation reads the initial URL, listens for hashchange, and increments a revision to remount pages when navigating. Same-page navigation also resets the revision, preserving the original replay of entrance animations. Page changes immediately reset scroll so intermediate sections do not trigger their entrance animations. After the requested section mounts, the hook schedules its anchor scroll and cancels stale timers when navigation changes.

Home and About share typed Motion props in config/animation.ts. The content was subsequently consolidated; tests compare headings, section counts, images, and action labels with the reviewed baseline. The old standalone Why Seawise view was unused because About already contains that material; its obsolete source was removed.

## Header and scrolling

The fixed header changes styling after 20 pixels of scrolling. The back-to-top button appears after 400 pixels. Both use useScrollThreshold, which initializes from current scroll and attaches/removes a passive listener. Back-to-top and anchor scrolling respect prefers-reduced-motion.

The header keeps its desktop dropdown and mobile drawer. Its primary controls are deliberately laid out in Header.tsx; service destinations come from SERVICE_NAVIGATION. Footer company links come from COMPANY_NAVIGATION. This refactor does not add new dropdown keyboard or focus behavior.

## Content and search

Home is five sections in pages/HomePage.tsx. About is five sections in pages/AboutPage.tsx. The homepage introduction and footer are unchanged. Home uses three company-strength summaries; About presents seven core values as cards and keeps additional business activities in a separate expandable section. Service pages use topic-specific content lists from content/services.ts. MaritimeTradingPage filters its local catalog by title, description, and tag, ignoring case. It does not call a search API. Search state resets when the page remounts.

The shared image map loads local photos from public/img/. Public logos are local. Google Fonts supplies the existing font families. Brand information is used by the footer, while the homepage heading and HTML metadata are separate editable text. The current headline and footer brand wording are retained.

## Inquiries

InquiryForm is shared by ContactPage and ConsultationModal. It supports flat styling for the contact page and fewer textarea rows in compact mode. Required values are checked using native input validation and the submit handler. model.ts owns initial/reset values, name resolution, and the clipboard summary.

The submission adapter remains **demo-only**. It waits 600 ms and returns a random SWM-INQ reference. It sends nothing, saves nothing, and does not guarantee a unique or durable reference. The existing success text claims dispatch and an operations queue; that wording does not represent a real integration. Connect a backend or change the wording before relying on it for real inquiries.

The receipt shows the resolved name and selected service. Copy uses navigator.clipboard and generally needs HTTPS or localhost. Clipboard rejection has no dedicated error UI yet. Reset clears fields and closes the modal when its callback is provided. Separate first/last names now appear correctly in copied summaries and receipts.

The consultation component uses a div with dialog roles, not a native dialog element. Existing limitations include no implemented focus trap, Escape handling, or body scroll lock. Duplicate form IDs can also occur if the contact form and modal are rendered together. Contextual requests now include their exact item in the select choices, and generic requests reset to Ship Management. These are explicit follow-up items, not capabilities guaranteed by this refactor.

## Hosting and scope

Vite generates static files into dist/. public/CNAME, public/404.html, public/.nojekyll, and public/img/ are copied unchanged. There is no backend, database, authentication, Gemini API, or required environment configuration in this repository.

The current GitHub workflow publishes pushes to main/master and supports manual dispatch. npm run deploy is a separate gh-pages publication command. Neither is run by npm run check. See DEVELOPMENT.md before publishing.

## Service boundaries

Ship Management now covers technical oversight, safety/compliance, vessel operations/crew readiness, and maintenance planning. Equipment supply belongs to Maritime Trading; the existing vessel sale/purchase offering is grouped there as a separate card (outside the equipment search results). The equipment catalog remains searchable. Standalone consultancy, inspection, repair, and port assignments belong to Marine Services. Cross-links help visitors choose another division without repeating its full catalog.

Existing events, general trading, food service, e-commerce, coffee trading, concierge, and hospitality offerings remain available under Additional Business Activities on About. They are no longer presented as ship-management tasks.

Service heroes no longer duplicate the closing consultation action. Item-specific inquiry buttons remain because they select the exact requested item. Home has one main hero action and one closing consultation action. The footer's existing action is intentionally preserved.
