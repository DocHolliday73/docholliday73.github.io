# Sheldon Dias — Software Engineering Portfolio
![Performance](https://img.shields.io/badge/Performance-100-22c55e)
![Accessibility](https://img.shields.io/badge/Accessibility-100-22c55e)
![Best Practices](https://img.shields.io/badge/Best_Practices-100-22c55e)
![SEO](https://img.shields.io/badge/SEO-100-22c55e)
![Tests](https://img.shields.io/badge/Tests-39%20Passed-22c55e)

![Portfolio Preview](public/social-preview.png)

A personal software engineering portfolio showcasing
artificial intelligence, software development, data
analytics, engineering experience and interactive
technical demonstrations.

The website combines a motorsport-inspired visual
identity with a modular React and TypeScript
architecture.

**Live Website:** https://docholliday73.github.io/

## Features

- Responsive portfolio website
- Professional experience and academic background
- Five detailed project case studies
- Four interactive software demonstrations
- Project category filtering
- Direct project and demonstration URLs
- Scroll-aware navigation
- Dynamic page progress indicator
- Accessible modal dialogs
- Reduced-motion support
- Lazy-loaded application components
- Browser-based machine learning inference
- Automated software testing

## Featured Projects

| Project | Technologies | Interactive Demo |
|---|---|---|
| IMDb Sentiment Classification | Python, Scikit-learn, TypeScript, NLP | Yes |
| Data Structures & Algorithms in C | C, TypeScript, Algorithms | Yes |
| Canadian Federal Election Analysis | Python, Pandas, Matplotlib | No |
| Automotive Diagnostics | React, TypeScript, SVG, Diagnostics | Yes |
| Focus Buddy | Python, React, TypeScript | Yes |

## Interactive Demonstrations

### IMDb Sentiment Classification

Browser-based inference using a trained TF-IDF
and Logistic Regression model.

The original Python model parameters are exported
to JSON and evaluated using an independently
implemented TypeScript inference engine.

Reference predictions generated using Scikit-learn
are used to verify numerical agreement.

### Linked-List Visualizer

An interactive implementation of a singly linked
list using immutable TypeScript data structures.

Supported operations include insertion, removal,
searching and traversal.

### Focus Buddy

A browser-based productivity application inspired
by the original Python command-line project.

Features include configurable focus sessions,
pause and resume functionality, session history
and browser-based persistent storage.

### Vehicle Instrumentation Simulator

An educational simulation featuring SVG
instrumentation, simplified vehicle dynamics,
manual gear selection and diagnostic fault
scenarios.

The simulator does not connect to a real vehicle
and is not intended for actual diagnostic use.

## Technology Stack

### Frontend

- React
- TypeScript
- Vite
- Tailwind CSS
- HTML5
- CSS3
- SVG

### Development and Testing

- ESLint
- TypeScript Compiler
- Node.js Test Runner
- Git
- GitHub

### Browser APIs

- IntersectionObserver
- ResizeObserver
- Local Storage
- Fetch API
- Native HTML Dialog API

## Project Structure

```text
portfolio-website/
├── public/
│   ├── models/
│   ├── brand.svg
│   ├── social-preview.png
│   ├── robots.txt
│   └── sitemap.xml
├── src/
│   ├── assets/
│   ├── components/
│   ├── data/
│   ├── demos/
│   ├── hooks/
│   ├── lib/
│   ├── sections/
│   ├── types/
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── tests/
├── index.html
├── package.json
├── tsconfig.test.json
├── vite.config.ts
└── README.md
```

## Architecture

The application separates presentation components,
project data, reusable hooks and application logic.

Interactive demonstrations use independent logic
modules that can be tested without rendering their
React interfaces.

Demonstration components are loaded on demand to
reduce the initial JavaScript bundle size.

The sentiment model is downloaded only when
inference is requested.

## Getting Started

### Prerequisites

- Node.js compatible with the installed Vite version
- npm
- Git

### Installation

```bash
git clone https://github.com/DocHolliday73/docholliday73.github.io.git
cd docholliday73.github.io
npm ci
```

### Development Server

```bash
npm run dev
```

### Production Build

```bash
npm run build
```

### Production Preview

```bash
npm run preview
```

## Automated Testing

Run the automated test suite:

```bash
npm test
```

| Module | Tests |
|---|---:|
| Linked List | 11 |
| Focus Buddy | 7 |
| Sentiment Classification | 7 |
| Vehicle Simulator | 14 |
| Total | 39 |

The sentiment classifier also verifies ten
reference predictions from the original Python
model within a numerical tolerance of 1e-6.

The automated tests primarily cover application
logic. Browser interaction and responsive layouts
are also checked manually.

## Quality Assurance

Run the complete verification pipeline:

```bash
npm run check
```

This performs:

1. ESLint verification
2. TypeScript compilation for testing
3. Automated application tests
4. Production compilation and bundling

## Performance

The application uses dynamic imports to separate
interactive demonstrations from the main website
bundle.

At the initial code-splitting milestone:

| Metric | Before | After |
|---|---:|---:|
| Main JavaScript bundle | 347.34 KB | 309.03 KB |
| Gzipped main bundle | 103.83 KB | 94.38 KB |

These measurements represent production build
output at that development milestone and may
change as the website evolves.

## Lighthouse Audit

The production website was evaluated using Google
PageSpeed Insights on December 7, 2026, with
Lighthouse 13.7.0.

| Category | Mobile | Desktop |
|---|---:|---:|
| Performance | 100 | 100 |
| Accessibility | 100 | 100 |
| Best Practices | 100 | 100 |
| SEO | 100 | 100 |

### Performance Metrics

| Metric | Mobile | Desktop |
|---|---:|---:|
| First Contentful Paint | 0.9 s | 0.2 s |
| Largest Contentful Paint | 0.9 s | 0.2 s |
| Total Blocking Time | 0 ms | 50 ms |
| Cumulative Layout Shift | 0 | 0 |
| Speed Index | 1.1 s | 0.5 s |

Both mobile and desktop audits achieved a score
of 100 in all four Lighthouse categories.

These results represent controlled homepage
laboratory tests at the time of the audit.
Real-world performance may vary.

[View PageSpeed Insights Report](https://pagespeed.web.dev/analysis/https-docholliday73-github-io/2mfko04knzkjx8oeflqd3f?form_factor=mobile)

## Design Philosophy

The website combines professional software
engineering presentation with an original
motorsport-inspired visual identity.

Its design emphasizes:

- Clear presentation
- Technical depth
- Consistent visual branding
- Responsive interfaces
- Accessibility
- Interactive learning

## Development Acknowledgement

This portfolio was developed as a personal
software engineering project with AI-assisted
development, including assistance with
architecture, implementation, debugging and
testing.

Individual case studies identify their respective
project context and contributions.

## Author

**Sheldon Dias**

Software Engineering Co-op Student

University of Guelph

Area of Emphasis: Artificial Intelligence

- GitHub: https://github.com/DocHolliday73
- LinkedIn: https://www.linkedin.com/in/sheldondias73/
- Portfolio: https://docholliday73.github.io/