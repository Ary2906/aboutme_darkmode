# Reflux React Portfolio

This is a React conversion of the Reflux HTML CSS Template. It's built with React 18, Vite, and uses a component-based architecture.

## Project Structure

```
src/
├── components/
│   ├── Sidebar.jsx          # Navigation sidebar component
│   ├── Sidebar.css          # Sidebar styling
│   ├── AboutMe.jsx          # About me section
│   ├── Skills.jsx           # Skills/services section
│   ├── Portfolio.jsx        # Projects showcase
│   └── Contact.jsx          # Contact form section
├── App.jsx                  # Main app component
├── App.css                  # Main styling
├── index.css                # Global styles
└── main.jsx                 # Entry point

assets/
├── css/                     # Original CSS files (optional)
├── js/                      # Original JavaScript files (optional)
├── images/                  # Images used in the portfolio
└── fonts/                   # Font files (optional)

vite.config.js              # Vite configuration
package.json                # Project dependencies
```

## Features

- **Responsive Design**: Mobile-friendly sidebar navigation
- **Component-Based**: Modular React components
- **Smooth Scrolling**: Navigation with smooth scroll behavior
- **Modern Styling**: CSS with gradients and transitions
- **Form Validation**: Contact form with validation
- **Skill Showcase**: Display skills with progress bars
- **Portfolio Section**: Show off your work
- **Social Links**: Links to social media profiles

## Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Navigate to the project directory:
```bash
cd html_aboutme_2
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The application will open at `http://localhost:5173` (or another port if 5173 is in use).

## Available Scripts

### Development
```bash
npm run dev
```
Starts the Vite development server with hot module replacement (HMR).

### Build
```bash
npm run build
```
Builds the project for production in the `dist` folder.

### Preview
```bash
npm run preview
```
Locally preview the production build.

## Components

### Sidebar
- Responsive navigation menu
- Social media links
- Author information
- Menu toggle on mobile

### AboutMe
- Introduction section
- Image showcase
- Call-to-action buttons

### Skills
- Display skills with proficiency percentages
- Progress bars
- Skill categories

### Portfolio
- Project showcase
- Filter by category
- Hover effects

### Contact
- Contact form
- Form validation
- Contact information display

## Customization

### Update Content
Edit the component files in `src/components/` to update:
- Author information in `Sidebar.jsx`
- About me text in `AboutMe.jsx`
- Skills in `Skills.jsx`
- Projects in `Portfolio.jsx`
- Contact information in `Contact.jsx`

### Update Images
Replace images in the `assets/images/` folder:
- `author-image.jpg` - Profile picture
- `left-image.jpg` - About section images
- `right-image.jpg` - About section images

### Customize Colors
Edit `src/components/Sidebar.css` and `src/App.css` to change:
- Primary gradient colors
- Text colors
- Background colors
- Hover effects

### Update Styling
Modify CSS files:
- `src/components/Sidebar.css` - Navigation styling
- `src/App.css` - Page layout and sections
- `src/index.css` - Global styles

## Technologies Used

- **React 18** - UI library
- **Vite** - Build tool and dev server
- **CSS3** - Styling
- **Bootstrap 4** - CSS framework (via CDN)
- **Font Awesome 4** - Icons (via CDN)
- **Google Fonts** - Typography

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers

## Performance

- Fast development with Vite's HMR
- Optimized production builds
- Lazy loading support ready
- Mobile responsive design

## License

This project is based on the Reflux Template by TemplateMo. 
Licensed under Creative Commons Attribution 3.0 Unported License.

## Credits

- Original template: https://templatemo.com/tm-531-reflux
- React conversion: 2024
