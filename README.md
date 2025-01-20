# International Law Firm - Angular Website

<div align="center">

![Angular](https://img.shields.io/badge/Angular-17.0-red?style=for-the-badge&logo=angular)
![TypeScript](https://img.shields.io/badge/TypeScript-5.2-blue?style=for-the-badge&logo=typescript)
![SCSS](https://img.shields.io/badge/SCSS-CSS3-pink?style=for-the-badge&logo=sass)
![License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)

A professional, modern law firm website built with Angular 17, featuring a responsive design, clean UI, and comprehensive legal services showcase.

[Features](#-features) • [Installation](#-getting-started) • [Demo](#-demo) • [Documentation](#-documentation) • [Contributing](#-contributing)

</div>

---

## 📋 Table of Contents

- [Overview](#-overview)
- [Features](#-features)
- [Screenshots](#-screenshots)
- [Getting Started](#-getting-started)
- [Project Structure](#-project-structure)
- [Technologies Used](#-technologies-used)
- [Customization](#-customization)
- [Building for Production](#-building-for-production)
- [Contributing](#-contributing)
- [License](#-license)
- [Author](#-author)

## 🎯 Overview

This is a fully responsive, modern website template for law firms built with Angular 17. It features a professional design with smooth animations, multiple sections for showcasing services, team members, testimonials, and a functional contact form. Perfect for legal practices looking to establish a strong online presence.

## ✨ Features

### Core Features
- ✅ **Fully Responsive Design** - Works seamlessly on desktop, tablet, and mobile devices
- ✅ **Modern UI/UX** - Clean, professional design with smooth animations and transitions
- ✅ **Component-Based Architecture** - Built with Angular standalone components
- ✅ **TypeScript** - Fully typed for better development experience
- ✅ **SCSS Styling** - Modular and maintainable stylesheets

### Page Sections
- 🏠 **Hero Section** - Eye-catching banner with key statistics and call-to-action
- ⚖️ **Services/Practice Areas** - Showcase of legal services with icons and descriptions
- 📖 **About Section** - Information about the law firm and its values
- 👥 **Team Section** - Display of attorneys and legal professionals
- 💬 **Testimonials** - Client reviews and feedback
- 📧 **Contact Form** - Functional contact form with validation
- 🔗 **Footer** - Comprehensive footer with links and contact information

### Additional Features
- Smooth scrolling navigation
- Mobile-friendly hamburger menu
- CSS variables for easy theming
- Google Fonts integration (Playfair Display, Inter)
- Semantic HTML structure
- Accessibility considerations

## 📸 Screenshots

> **Note:** Add screenshots of your website here. You can include images showing:
> - Desktop view
> - Mobile view
> - Different sections of the website

## 🚀 Getting Started

### Prerequisites

Before you begin, ensure you have the following installed:
- **Node.js** (v18.0.0 or higher) - [Download](https://nodejs.org/)
- **npm** (v9.0.0 or higher) - Comes with Node.js
- **Angular CLI** (v17.0.0 or higher) - Will be installed as a dependency

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/international-law-firm.git
   cd international-law-firm
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```
   or
   ```bash
   ng serve
   ```

4. **Open your browser**
   Navigate to `http://localhost:4200` to view the application.

   The app will automatically reload if you change any of the source files.

### Development Commands

```bash
# Start development server
npm start

# Build for production
npm run build

# Build with watch mode
npm run watch

# Run tests (if configured)
npm test
```

## 📁 Project Structure

```
international-law-firm/
├── src/
│   ├── app/
│   │   ├── components/
│   │   │   ├── header/          # Navigation header component
│   │   │   ├── hero/            # Hero section with statistics
│   │   │   ├── services/       # Practice areas/services section
│   │   │   ├── about/          # About the firm section
│   │   │   ├── team/           # Team members section
│   │   │   ├── testimonials/   # Client testimonials
│   │   │   ├── contact/        # Contact form component
│   │   │   └── footer/         # Footer component
│   │   ├── app.component.ts    # Main app component
│   │   └── app.routes.ts       # Routing configuration
│   ├── assets/                 # Static assets (images, icons, etc.)
│   ├── styles.scss            # Global styles and CSS variables
│   ├── index.html             # Main HTML file
│   └── main.ts                # Application entry point
├── angular.json               # Angular configuration
├── package.json               # Project dependencies
├── tsconfig.json              # TypeScript configuration
└── README.md                  # This file
```

## 🛠 Technologies Used

- **[Angular 17](https://angular.io/)** - Frontend framework
- **[TypeScript](https://www.typescriptlang.org/)** - Programming language
- **[SCSS](https://sass-lang.com/)** - CSS preprocessor
- **[Google Fonts](https://fonts.google.com/)** - Typography (Playfair Display, Inter)
- **[Angular CLI](https://cli.angular.io/)** - Development tooling

## 🎨 Customization

### Changing Colors

Edit the CSS variables in `src/styles.scss`:

```scss
:root {
  --primary-color: #1a4d7a;      // Main brand color
  --secondary-color: #d4af37;    // Accent color
  --text-dark: #2c3e50;          // Dark text
  --text-light: #7f8c8d;         // Light text
  --bg-light: #f8f9fa;           // Background color
  --white: #ffffff;              // White color
  --border-color: #e0e0e0;       // Border color
}
```

### Updating Content

- **Services**: Edit `src/app/components/services/services.component.ts`
- **Team Members**: Edit `src/app/components/team/team.component.ts`
- **Testimonials**: Edit `src/app/components/testimonials/testimonials.component.ts`
- **Contact Information**: Edit `src/app/components/contact/contact.component.html` and `src/app/components/footer/footer.component.html`

### Changing Fonts

Update the Google Fonts link in `src/index.html`:

```html
<link href="https://fonts.googleapis.com/css2?family=YourFont:wght@400;700&display=swap" rel="stylesheet">
```

Then update the font-family in `src/styles.scss`.

## 🏗 Building for Production

### Build Command

```bash
npm run build
```

This will create an optimized production build in the `dist/` directory.

### Build Options

```bash
# Production build with optimization
ng build --configuration production

# Development build
ng build --configuration development

# Build with specific output path
ng build --output-path=./custom-dist
```

### Deploying

The `dist/international-law-firm` folder contains the production-ready files. You can deploy this folder to any static hosting service:

- **Netlify** - Drag and drop the dist folder
- **Vercel** - Connect your repository
- **GitHub Pages** - Use GitHub Actions
- **AWS S3** - Upload to S3 bucket
- **Firebase Hosting** - Use Firebase CLI

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request. Here's how you can contribute:

1. **Fork the repository**
2. **Create your feature branch** (`git checkout -b feature/AmazingFeature`)
3. **Commit your changes** (`git commit -m 'Add some AmazingFeature'`)
4. **Push to the branch** (`git push origin feature/AmazingFeature`)
5. **Open a Pull Request**

### Contribution Guidelines

- Follow the existing code style
- Add comments for complex logic
- Update the README if needed
- Test your changes thoroughly
- Ensure responsive design is maintained

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

```
MIT License

Copyright (c) 2025 International Law Firm

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

## 👤 Author

**Super-Dev-0325**

- Email: super-dev00@outlook.com
- GitHub: [@yourusername](https://github.com/yourusername)

## 🙏 Acknowledgments

- [Angular](https://angular.io/) team for the amazing framework
- [Google Fonts](https://fonts.google.com/) for beautiful typography
- Design inspiration from modern law firm websites

## 📞 Support

If you have any questions or need help, please:
- Open an [issue](https://github.com/yourusername/international-law-firm/issues)
- Contact the author at super-dev00@outlook.com

---

<div align="center">

**⭐ If you find this project helpful, please give it a star! ⭐**

Made with ❤️ using Angular

</div>
