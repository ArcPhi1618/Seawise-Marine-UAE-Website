# Editing guide

Run npm run dev before editing. All paths below are relative to the project root. Use npm run format followed by npm run check when finished.

## Find the correct file

| Change                                                       | File                                                        |
| ------------------------------------------------------------ | ----------------------------------------------------------- |
| Homepage order                                               | src/pages/HomePage.tsx                                      |
| Homepage headline and hero                                   | src/pages/home/HeroSection.tsx                              |
| Homepage introduction                                        | src/pages/home/IntroductionSection.tsx                      |
| Three homepage service cards                                 | src/pages/home/CoreServicesSection.tsx                      |
| Homepage grouped strengths                                   | src/pages/home/WhyChooseSection.tsx                         |
| Homepage closing contact buttons                             | src/pages/home/ContactSection.tsx                           |
| About section order                                          | src/pages/AboutPage.tsx                                     |
| About hero and company introduction                          | src/pages/about/HeroSection.tsx and IntroductionSection.tsx |
| Full Why Seawise content                                     | src/pages/about/WhySeawiseSection.tsx                       |
| About closing contact button                                 | src/pages/about/ContactSection.tsx                          |
| Ship management page                                         | src/pages/ShipManagementPage.tsx                            |
| Trading catalog and search UI                                | src/pages/MaritimeTradingPage.tsx                           |
| Marine services page                                         | src/pages/MarineServicesPage.tsx                            |
| Contact page                                                 | src/pages/ContactPage.tsx                                   |
| Header and mobile menu                                       | src/components/layout/Header.tsx                            |
| Footer layout                                                | src/components/layout/Footer.tsx                            |
| Footer brand copy and tagline                                | src/content/brand.ts                                        |
| Shared image URLs                                            | src/content/images.ts                                       |
| Contact values                                               | src/content/contact.ts                                      |
| Company strengths, seven core values, and company activities | src/content/company.ts                                      |
| Ship management catalog and process steps                    | src/content/ship-management.ts                              |
| Trading catalog entries                                      | src/content/maritime-trading.ts                             |
| Marine services catalog entries                              | src/content/marine-services.ts                              |
| Service navigation and footer links                          | src/config/navigation.ts                                    |
| Entrance animation                                           | src/config/animation.ts                                     |
| Shared colors                                                | src/styles/theme.css                                        |
| Fonts, grids, and base CSS                                   | src/styles/global.css                                       |
| Browser title, social metadata, favicon, font loading        | index.html                                                  |

## Change text and services

Shared or repeated content lives in src/content/. Keep property names and exported constant names intact; edit their values. Text used in just one section stays in that section's TSX file, beside its markup.

For example, add a searchable trading category to MARITIME_TRADING_ITEMS:

```ts
{
  title: 'Navigation Equipment',
  description: 'Describe the equipment you actually supply.',
  tag: 'Bridge Systems',
},
```

The trading page automatically renders the item, and its title, description, and tag become searchable. Homepage service summaries are separately written in CoreServicesSection.tsx, so catalog edits do not automatically rewrite them.

Ship management entries have stable IDs. Preserve IDs and keep them unique. Their icons are selected by ID in getServiceIcon inside ShipManagementPage.tsx; rearranging entries no longer swaps their icons. Marine service icons use iconName in MarineServicesPage.tsx. Add the matching Lucide icon import and lookup case when introducing a new icon.

COMPANY_STRENGTHS in content/company.ts contains the three themes used on the homepage. CORE_VALUES in the same file supplies the seven cards in About's Core Values section. About's hero, purpose, and section layout are in AboutPage.tsx. Additional business activities remain in company.ts and appear in a separate expandable section below Core Values. VESSEL_TRADING from company.ts appears on Maritime Trading.

## Change the tagline or logo

The current homepage headline is written in home/HeroSection.tsx. The footer reads BRAND_INFO.tagline from content/brand.ts. The HTML title and social preview text are separately defined in root index.html and are not automatically synchronized with either. Edit all relevant locations when changing branding; they intentionally retain the wording from the existing site.

The header logo markup is in components/layout/Header.tsx. The favicon is linked in index.html. Logo assets live in public/img/. Prefer that single directory; the duplicate root img/ copy was removed because it was byte-identical and was not the Vite public asset source.

## Replace images

1. Put a suitably sized, optimized image in public/img/.
2. In content/images.ts, set the relevant URL to 'img/your-file.webp'. The relative path works with the existing Vite base './' configuration.
3. Update the alt text in the section that displays it.
4. Check mobile and desktop cropping. Most images use object-cover.

Remote image URLs can remain in the content map. Verify what the actual image depicts; comments and alt text are not proof of the remote photo's subject. Files in public/ are copied unchanged into dist/. Do not include 'public/' in image URLs.

## Change contact details

CONTACT_INFO_PLACEHOLDERS in content/contact.ts is shared by the footer and contact page. Replace values with verified details and update visible placeholder labels in the page where applicable. Preserve each field name unless updating its consumers too. Displayed phone/email text does not automatically become a tel:/mailto: link; update the relevant JSX if you want clickable contact details.

## Style and animation

Custom colors have names such as --color-marine-canvas and --color-marine-panel in styles/theme.css. Tailwind uses these through bg-marine-canvas, from-marine-canvas, and related classes. Changing a token updates all uses without searching for a hex value. Original color values are preserved.

Spacing, borders, typography, and responsive layout remain in JSX className attributes. Use complete static Tailwind class strings rather than building class names from arbitrary values.

Fonts are loaded in index.html and assigned by font-display, font-heading, and font-tech in global.css. Some elements use Tailwind font-sans; configure --font-sans in theme.css too if changing the overall default sans family.

Home and About use Motion's sectionAnimation in config/animation.ts. Edit duration, easing, initial position, and viewport settings there. To turn off entrance motion for a section, replace its motion.section with section and remove the spread props, then remove unused imports. The current entrance animations do not explicitly opt out for reduced motion; that is a separate accessibility improvement. Navigation scrolling does respect reduced motion.

## Navigation and adding a page

PAGE_IDS defines canonical page URLs. PageId additionally accepts why-seawise, which routes to the Why Seawise section within About. Keep existing IDs stable for bookmarks.

SERVICE_NAVIGATION drives the desktop services dropdown, mobile service list, and footer divisions. COMPANY_NAVIGATION drives footer company links. The header's primary Home/About/Services/Contact controls remain explicitly laid out in Header.tsx to preserve its design. Add a primary menu item there if needed; changing a footer list alone does not add a header item.

To add a page:

1. Create src/pages/YourPage.tsx and export its component.
2. Add its ID to PAGE_IDS in config/navigation.ts.
3. Import it in app/PageContent.tsx and add a record entry. TypeScript reports missing canonical page entries.
4. Add the desired navigation entry. For a new service dropdown entry, add its icon in Header.tsx's SERVICE_ICONS.
5. Add tests for the route and page content, then check direct URLs, back/forward, mobile navigation, and same-page clicks.

Use onNavigate(pageId) for page buttons. The hook resets scroll and remounts the selected page so entrance animations replay. #core-services opens the homepage services section; #why-seawise opens About at its named section. There is no separate WhySeawisePage to edit.

## Edit the inquiry form

| Concern                                             | File under src/features/inquiries/ |
| --------------------------------------------------- | ---------------------------------- |
| Fields, labels, required checks, clipboard action   | InquiryForm.tsx                    |
| General service choices                             | config.ts                          |
| Data shape                                          | types.ts                           |
| Empty/reset values, name resolution, copied summary | model.ts                           |
| Submission integration point                        | submission.ts                      |
| Success/receipt layout                              | InquiryReceipt.tsx                 |
| Consultation overlay                                | ConsultationModal.tsx              |

When adding a field, update the interface, createInquiry defaults, corresponding input name and label, validation, and inquirySummary if it should be copied. The model resolves fullName or firstName + lastName consistently for validation, receipt, and copied text.

The contact page uses the flat form layout; the modal uses the compact option. Test both. SERVICE_OPTIONS defines general categories. getServiceOptions(initialService) includes the exact item requested by a contextual button, so it is visibly selected. Generic consultation requests reset to Ship Management.

submitDemoInquiry currently accepts no form data and returns a generated reference after a delay. To send real inquiries, replace it with an async adapter accepting InquiryFormData, call a backend you control, and return a server-confirmed reference. Update handleSubmit to pass the data. Keep success behind a confirmed response and preserve a visible failure path. Put private credentials on the server, never in Vite client code.

## Content boundaries after consolidation

Home has five sections: hero, unchanged introduction, concise services, Why Choose Seawise, and a closing consultation action. The footer is unchanged.

Edit content/divisions.ts for each division's one-sentence description and three homepage capabilities. The same descriptions explain related services through components/RelatedServices.tsx. Ship Management covers ongoing vessel responsibility; Maritime Trading covers equipment supply and vessel trading; Marine Services covers standalone assignments. Keep detailed lists on their service page.

About has five sections: hero/background, Our Purpose, Core Values, expandable additional business activities, and a closing action. The #why-seawise anchor points to Core Values. Keep the seven values distinct from the homepage's three company-strength summaries.
