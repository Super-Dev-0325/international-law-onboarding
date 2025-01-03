# International Law Firm - Angular Website

A professional, modern law firm website built with Angular 17, featuring a responsive design and clean UI.

## Initial Setup

## Features

- **Responsive Design**: Fully responsive layout that works on all devices
- **Modern UI/UX**: Clean, professional design with smooth animations
- **Multiple Sections**:
  - Hero section with statistics
  - Services/Practice Areas
  - About section
  - Team showcase
  - Client testimonials
  - Contact form
  - Footer with links

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm start
```

3. Open your browser and navigate to `http://localhost:4200`

### Build for Production

```bash
npm run build
```

The build artifacts will be stored in the `dist/` directory.

## Technologies Used

- Angular 17
- TypeScript
- SCSS
- Google Fonts (Playfair Display, Inter)

## Project Structure

```
src/
├── app/
│   ├── components/
│   │   ├── header/
│   │   ├── hero/
│   │   ├── services/
│   │   ├── about/
│   │   ├── team/
│   │   ├── testimonials/
│   │   ├── contact/
│   │   └── footer/
│   ├── app.component.ts
│   └── app.routes.ts
├── styles.scss
└── index.html
```

## Customization

You can easily customize:
- Colors in `src/styles.scss` (CSS variables)
- Content in component TypeScript files
- Styling in individual component SCSS files
- Fonts in `src/index.html`

## License

This project is open source and available for use.

