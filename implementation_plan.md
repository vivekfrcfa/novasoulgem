# Implementation Plan - Nova Soul Gem

## Goal Description
Create **Nova Soul Gem**, a premium jewelry e-commerce website identical in structure and "soul" to Blue Nile. The site will feature a luxurious, "wow" design with smooth animations, glassmorphism, and a high-end feel.

## User Review Required
> [!IMPORTANT]
> **Tech Stack Selection**: I will use **Next.js** for the web application framework. for styling, I will use **CSS Modules (Vanilla CSS)** to strictly follow the "No Tailwind unless requested" rule. This allows for maximum customizability and "premium" feel.

> [!NOTE]
> **Visual Assets**: Since I cannot scrape the actual images from different sources easily, I will use the `generate_image` tool to create premium placeholder assets for jewelry (Rings, Necklaces, etc.) to ensure the mockups look real.

## Proposed Changes

### Tech Stack
- **Framework**: Next.js (App Router)
- **Styling**: CSS Modules (Vanilla CSS) with CSS Variables for theming.
- **Fonts**: Google Fonts (Inter/Playfair Display) for a mix of modern and classic luxury.
- **Icons**: Lucide React.

## 4. Saleor E-commerce Integration (Headless Core)
Transition from mock data to a robust, scalable backend using **Saleor Cloud**.

### Data Architecture
-   **Product Types**:
    -   `Diamond`: Custom attributes for Carat, Cut, Color, Clarity, Shape.
    -   `Ring Setting`: Attributes for Metal Type and Ring Size variants.
    -   `Finished Jewelry`: Standard e-commerce attributes.
-   **Channel Management**: Set up a default channel (e.g., `default-channel`) with USD currency.

### API & State Management
-   **GraphQL Client**: Use `urql` or `@saleor/sdk` for type-safe queries.
-   **Checkout Flow**: 
    -   Use the `Checkout` object for both Cart and Checkout.
    -   Persist `checkoutId` in `localStorage` or session cookies.
-   **Mutations**:
    -   `checkoutCreate`: Initialize a cart.
    -   `checkoutLinesAdd`: Add individual pieces or configured rings.
    -   `checkoutPaymentCreate`: Integrate with Stripe/Adyen.

### Integration Steps
1.  **Environment Setup**: Configure `.env.local` with `NEXT_PUBLIC_SALEOR_API_URL`.
2.  **Product Sync**: Create GraphQL queries to replace `mockData.js`. 
3.  **Cart Drawer**: Implement a global cart UI component.
4.  **Builder Integration**: The "Add to Shopping Bag" in the Ring Configurator will now trigger a `checkoutLinesAdd` with the selected Setting and Diamond variant IDs.

### Design System
- **Colors**:
  - Primary: Deep Navy (`#0A192F`)
  - Secondary: Teal/Cyan Accent (`#64FFDA` - similar to Blue Nile's focus but more "Nova" electric) - *Correction*: To stay "identical" to Blue Nile, I will use their classic Navy (`#2c3e50`) and White, but add the "Nova" flair with subtle glowing effects.
  - Background: Pure White (`#FFFFFF`) to Light Gray (`#F8F9FA`).
- **Typography**:
  - Headings: *Playfair Display* (Serif) - Premium, Classic.
  - Body: *Inter* or *Lato* (Sans-serif) - Clean, Readable.

### Project Structure
#### [NEW] `d:/nova`
- Initialize standard Next.js directory structure.

### Core Components
#### [NEW] [Layout Components]
- `src/components/layout/Header.js`: Mega-menu with hover effects.
- `src/components/layout/Footer.js`: Comprehensive footer with trust badges.

#### [NEW] [UI Components]
- `src/components/ui/Hero.js`: Full-width video or image slider with "Build Your Own Ring" CTA.
- `src/components/ui/ProductCard.js`: Elegant card with hover zoom, quick view, and price.
- `src/components/ui/FilterSidebar.js`: Accordion-style filters for Cut, Color, Carat, Price.

### Pages
#### [NEW] [Pages]
- `src/app/page.js`: Homepage with "Timeless Objects of Affection" sections.
- `src/app/engagement-rings/page.js`: Product Listing Page (PLP).
- `src/app/products/[id]/page.js`: Product Detail Page (PDP) with 360-view placeholder.

## Verification Plan

### Automated Tests
- **Build Check**: Run `npm run build` to ensure no build errors.
- **Lint Check**: Run `npm run lint` to verify code quality.

### Manual Verification
- **Browser Testing**: Use `browser_subagent` (or manual user check if subagent fails) to:
    1. Verify Homepage layout and responsiveness.
    2. Check Mega Menu interaction.
    3. Verify "Add to Cart" flow (UI only).
    4. Check mobile responsiveness.
