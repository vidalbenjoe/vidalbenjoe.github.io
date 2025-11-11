<<<<<<< HEAD
# Developer Portfolio

A modern, responsive developer portfolio built with Next.js, TypeScript, and Tailwind CSS. This portfolio is configured to deploy automatically to GitHub Pages.

## Features

- 🎨 Modern and responsive design
- 🌙 Dark mode support
- 📱 Mobile-friendly
- ⚡ Fast and optimized
- 🚀 Easy deployment to GitHub Pages
- 🎯 Smooth scrolling navigation

## Sections

- **Hero**: Introduction and call-to-action
- **About**: Personal information and quick facts
- **Skills**: Technical skills and technologies
- **Projects**: Featured projects with links
- **Contact**: Social links and contact information

## Getting Started

### Prerequisites

- Node.js 20.9.0 or higher
- npm, yarn, pnpm, or bun

### Installation

1. Clone the repository:
```bash
git clone https://github.com/yourusername/portfolio.git
cd portfolio
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Customization

### Update Personal Information

1. **Hero Section** (`components/Hero.tsx`):
   - Change "Your Name" to your actual name
   - Update the job title
   - Modify the description

2. **About Section** (`components/About.tsx`):
   - Update the about text with your information
   - Modify quick facts

3. **Skills Section** (`components/Skills.tsx`):
   - Update skill categories and technologies

4. **Projects Section** (`components/Projects.tsx`):
   - Replace placeholder projects with your actual projects
   - Update GitHub and demo links

5. **Contact Section** (`components/Contact.tsx`):
   - Update email address
   - Add your GitHub and LinkedIn URLs

### Styling

The project uses Tailwind CSS for styling. You can customize colors, fonts, and spacing in:
- `app/globals.css` - Global styles
- Component files - Individual component styles

## Deployment to GitHub Pages

### Automatic Deployment (Recommended)

1. **Enable GitHub Pages**:
   - Go to your repository settings
   - Navigate to "Pages" in the left sidebar
   - Under "Source", select "GitHub Actions"

2. **Push to main branch**:
   - The GitHub Actions workflow will automatically build and deploy your site
   - Your site will be available at `https://yourusername.github.io/portfolio`

### Manual Deployment

1. Build the project:
```bash
npm run build
```

2. The static files will be in the `out` directory

3. Push the `out` directory to the `gh-pages` branch or use GitHub Actions

### Important Notes

- If your repository name is not "portfolio", you'll need to update `next.config.ts`:
  ```typescript
  basePath: '/your-repo-name',
  assetPrefix: '/your-repo-name',
  ```

- Make sure to uncomment these lines in `next.config.ts` if deploying to a subdirectory

## Project Structure

```
portfolio/
├── app/
│   ├── layout.tsx      # Root layout
│   ├── page.tsx         # Home page
│   └── globals.css      # Global styles
├── components/
│   ├── Header.tsx       # Navigation header
│   ├── Hero.tsx         # Hero section
│   ├── About.tsx        # About section
│   ├── Skills.tsx       # Skills section
│   ├── Projects.tsx     # Projects section
│   └── Contact.tsx      # Contact section
├── .github/
│   └── workflows/
│       └── deploy.yml   # GitHub Actions workflow
└── public/              # Static assets
```

## Technologies Used

- [Next.js](https://nextjs.org/) - React framework
- [TypeScript](https://www.typescriptlang.org/) - Type safety
- [Tailwind CSS](https://tailwindcss.com/) - Styling
- [GitHub Actions](https://github.com/features/actions) - CI/CD

## License

This project is open source and available under the [MIT License](LICENSE).

## Contributing

Feel free to fork this project and customize it for your own portfolio!
=======
# vidalbenjoe.github.io
My portfolio
>>>>>>> f57cc98306c792924e6c6f15dedc21a87127e7df
