# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is an imweb (아임웹) HTML widget system for Candid Music (캔디드뮤직), a Korean music distribution service. The project consists of standalone HTML widget files that can be directly deployed to the imweb platform without a build process.

## Project Structure

```
imweb-widget-test/
├── css/
│   ├── widget.css           # Main stylesheet (2,372 lines)
│   └── widget.css.backup    # Backup stylesheet
├── js/
│   └── widget.js            # Main JavaScript (314 lines)
├── images/
│   ├── services1.png        # Service images
│   └── services2.png
├── index.html               # Main landing page (388 lines)
├── about.html               # About page (3,751 lines)
├── footer.html              # Footer component (371 lines)
├── widget-example.html      # Example widget (414 lines)
└── CLAUDE.md                # This file
```

## Architecture & Code Structure

### Widget System Architecture

- **Standalone HTML files**: Each widget is a self-contained HTML file with linked CSS/JS
- **imweb platform integration**: Widgets are designed to work within imweb's CMS environment
- **Mobile-first responsive design**: Optimized for mobile devices with iOS Safari compatibility
- **No build process**: Files are edited and deployed directly

### Key Files & Responsibilities

#### HTML Widgets (`*.html`)

**index.html** (388 lines) - Main landing page widget
- Hero section with animated glow effect
- "For Independent" section with circular SVG text animation
- "All in One" service grid (8 service cards)
- External CSS/JS linking: `<link rel="stylesheet" href="css/widget.css">` and `<script src="js/widget.js">`

**about.html** (3,751 lines) - About page widget
- Comprehensive about page with multiple sections
- Uses unified layout system with `.section-wrapper` and `.section-inner`
- Inline styles (self-contained)

**footer.html** (371 lines) - Footer component widget
- Company information and SNS links
- Contact details and copyright
- Inline styles (self-contained)

**widget-example.html** (414 lines) - Example/template widget

#### Core JavaScript (`js/widget.js` - 314 lines)

**Artist Data Management**
- 4 artist objects with genre classifications (INDIE, HIPHOP)
- Artists: ALEPH, Ghvstclub, 경제환, MilliMax
- Image URLs from CDN (cdn.imweb.me)

**Interactive Components**
- `initArtistInteraction()`: Desktop hover + mobile touch interaction with dimming effects
- `initProductCards()`: Intersection Observer-based card animations
- `initScrollAnimations()`: Scroll-triggered visibility animations
- `initHeroGlow()`: Hero section glow effect based on scroll progress
- `adjustCircularTextSize()`: Responsive SVG text sizing for circular animation

**Mobile Optimization**
- Touch event handling with `passive: true` listeners
- Device detection: `matchMedia("(max-width: 480px)")` and `ontouchstart` detection
- Touch duration tracking to differentiate taps from scrolls (< 200ms)
- Resize throttling with `setTimeout` debouncing (250ms)

**Performance Features**
- RequestAnimationFrame-based scroll throttling
- IntersectionObserver for lazy animations
- ResizeObserver for dynamic text sizing

#### CSS Architecture (`css/widget.css` - 2,372 lines)

**Design System**
- CSS Variables: `--primary-color: #ff4444`, `--bg-dark: #000000`, etc.
- Dark theme with black background (`#000000`)
- Gradient definitions: `--gradient-primary`, `--gradient-accent`

**Layout System**
- `.candid-widget-container`: Main wrapper (max-width: 100%)
- `.candid-section`: Section container (max-width: 1140px, padding: 120px 0)
- `.section-wrapper` and `.section-inner`: Unified layout system for about.html

**Responsive Breakpoints**
- Mobile: max-width 480px
- Tablet: 481px - 768px
- Desktop: 769px+

**Key Features**
- Hero glow effect animations
- Service card hover effects
- Circular SVG text animations
- Artist card interactions (dimming, active states)
- Scroll indicator animations

### Key Components & Systems

#### Hero Section (index.html)
- Animated glow effect (`.hero-glow`) that expands on scroll
- Scroll progress-based size (100px → 1500px), opacity (0 → 1), and blur (0 → 20px)
- Hero content fades and blurs as user scrolls
- Scroll indicator with mouse animation

#### For Independent Section
- Candid Music logo SVG
- Multi-layer blur effect for title (6 blur layers)
- Circular rotating text using SVG `<textPath>` with "For Independent" text
- Auto-adjusting font size based on viewport (32px mobile, 26px tablet, 32px desktop)

#### All in One Section
- 8 service cards with images from CDN
- Services: 음원유통, 음원제작, 매니지먼트, 공연기획, 라이브음향, 음향장비판매, 심의대행, 공간음악 큐레이션
- Overlay effects on hover

#### Artist Interaction System
- Desktop: Hover to dim other artists
- Mobile/Touch: Tap to toggle active state (exclusive selection)
- Touch duration detection prevents accidental activation during scroll

## Development Guidelines

### Mobile Compatibility

- Always use `passive: true` for touch event listeners (iOS Safari requirement)
- Test scroll behavior on iOS Safari specifically
- Avoid `preventDefault()` on touch events unless absolutely necessary
- Touch duration threshold: 200ms to differentiate taps from scrolls
- Maintain vertical scroll priority over horizontal gestures

### imweb Platform Considerations

- Widgets run within imweb's existing DOM structure
- Some CSS may require `!important` to override imweb's base styles
- External resources (images) use CDN: `https://cdn.imweb.me/upload/S202201108df6d9a7e8541/`
- Widgets should be self-contained with minimal external dependencies
- Test within imweb environment for final validation

### CSS Guidelines

- Primary stylesheet: `css/widget.css` (keep backup before major changes)
- Use CSS variables for consistent theming
- Test scroll-related CSS thoroughly on mobile devices
- Container max-width: 1140px for sections, 1200px for footer
- Dark theme is the base design (#000 background)

### JavaScript Guidelines

- All initialization happens in `DOMContentLoaded` event
- Use IntersectionObserver for scroll-based animations (not scroll events when possible)
- Implement proper touch event handling with passive listeners
- Use ResizeObserver for responsive component updates
- Desktop/mobile branching based on matchMedia and touch detection

### File Management

- HTML files can be edited directly (no build step)
- CSS changes go to `css/widget.css`
- JavaScript changes go to `js/widget.js`
- Keep `css/widget.css.backup` updated before major CSS refactoring
- Images hosted on imweb CDN (do not add local image files unless necessary)

### Deployment Process

1. Edit HTML/CSS/JS files directly
2. Test locally by opening HTML files in browser
3. Upload to imweb platform as widget code
4. Test within imweb environment
5. No build or compilation step required

### 유의사항

모든 수정 후 기능이 제대로 구현되는지 테스트를 진행해주세요.
단 별도의 테스트 파일이나 폴더는 생성하지 않습니다.
명령에 관한 사항만 수행합니다.
명령하지 않은 사항에 대해서 추가로 작업을 수행하지 않습니다.
명령한 사항에 대해 정확히 파악 후, side effect를 고려하여 설명 한 후에 의견을 물은 후에 작업을 수행합니다.
