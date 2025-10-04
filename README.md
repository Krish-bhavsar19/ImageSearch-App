# React Image Search App

A modern, responsive React TypeScript application that allows users to search for high-quality images using the Unsplash API. This project demonstrates a complete conversion from vanilla JavaScript to a modern React architecture with TypeScript, component-based design, and modern development tools.

## ✨ Features

- 🔍 **Smart Search** - Search for images using keywords with real-time results
- 📱 **Responsive Design** - Works seamlessly on desktop, tablet, and mobile devices
- 🌙 **Dark Theme UI** - Beautiful dark interface with smooth transitions
- 🖼️ **Interactive Gallery** - Image hover effects with overlay descriptions
- 📄 **Infinite Loading** - Load more images with pagination support
- ⚡ **Performance Optimized** - Lazy loading images and efficient API calls
- 🎨 **Smooth Animations** - CSS transitions and hover effects
- 🔒 **Type Safety** - Full TypeScript implementation
- 🛠️ **Modern Tooling** - Vite for fast development and building
- ♿ **Accessible** - Proper alt texts and keyboard navigation support

## 🛠️ Getting Started

### Prerequisites

Before running this project, make sure you have the following installed:

- **Node.js** (version 16 or higher) - [Download here](https://nodejs.org/)
- **npm** (comes with Node.js) or **yarn** package manager
- A modern web browser (Chrome, Firefox, Safari, Edge)

### Installation

1. **Clone or navigate to the project directory:**
   ```bash
   cd react-image-search
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```
   
   Or if you prefer yarn:
   ```bash
   yarn install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```
   
   Or with yarn:
   ```bash
   yarn dev
   ```

4. **Open your browser:**
   Visit `http://localhost:5173` to see the app running

### 🏗️ Building for Production

To create an optimized production build:

```bash
npm run build
```

The built files will be generated in the `dist` directory, ready for deployment.

To preview the production build locally:
```bash
npm run preview
```

## 🔑 API Configuration

This app uses the [Unsplash API](https://unsplash.com/developers) to fetch high-quality images. 

### Current Setup
The API key is currently included in the source code for demonstration purposes.

### For Production Use
**Important:** For production deployment, you should:

1. **Create your own Unsplash API account:**
   - Visit [Unsplash Developers](https://unsplash.com/developers)
   - Create a new application
   - Get your access key

2. **Secure your API key:**
   - Create a `.env` file in the project root:
     ```env
     VITE_UNSPLASH_ACCESS_KEY=your_access_key_here
     ```
   - Update the API key usage in `src/App.tsx`:
     ```typescript
     const ACCESS_KEY = import.meta.env.VITE_UNSPLASH_ACCESS_KEY
     ```
   - Add `.env` to your `.gitignore` file

3. **Rate Limits:**
   - Demo apps: 50 requests per hour
   - Production apps: 5,000 requests per hour

## 📁 Project Structure

```
react-image-search/
├── 📁 public/                  # Static assets
├── 📁 src/
│   ├── 📁 components/
│   │   ├── Header.tsx          # Search header with input and title
│   │   └── ImageGrid.tsx       # Image gallery and load more functionality
│   ├── types.ts                # TypeScript interface definitions
│   ├── App.tsx                 # Main application component
│   ├── App.css                 # Application-specific styles
│   ├── main.tsx               # React application entry point
│   └── index.css              # Global styles and CSS reset
├── index.html                 # HTML template
├── package.json               # Dependencies and npm scripts
├── tsconfig.json              # TypeScript compiler configuration
├── tsconfig.node.json         # TypeScript config for Node.js tools
├── vite.config.ts             # Vite bundler configuration
└── README.md                  # Project documentation
```

## 🔧 Technologies Used

### Core Technologies
- **[React 18](https://reactjs.org/)** - Modern UI library with hooks
- **[TypeScript](https://www.typescriptlang.org/)** - Type-safe JavaScript
- **[Vite](https://vitejs.dev/)** - Fast build tool and dev server

### Styling & UI
- **CSS3** - Custom styles with modern features
- **CSS Grid & Flexbox** - Responsive layout system
- **CSS Transitions** - Smooth animations and hover effects

### API & Data
- **[Unsplash API](https://unsplash.com/developers)** - High-quality image source
- **Fetch API** - Native HTTP requests

### Development Tools
- **ESLint** - Code linting and quality
- **Hot Module Replacement** - Instant development feedback

## 🎮 Usage

1. **Search for images:**
   - Type keywords in the search input
   - Press Enter or click the search icon
   - Results will appear in a responsive grid

2. **View image details:**
   - Hover over any image to see its description
   - Images load lazily for better performance

3. **Load more images:**
   - Click "Load More" button to fetch additional results
   - Button appears only when more images are available

4. **Responsive viewing:**
   - The app adapts to different screen sizes
   - Mobile-friendly touch interactions

## 🔧 Troubleshooting

### Common Issues

**1. App won't start**
```bash
# Clear npm cache
npm cache clean --force

# Delete node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

**2. API errors**
- Check your internet connection
- Verify the Unsplash API is accessible
- Ensure API key is valid (if using custom key)

**3. Build errors**
```bash
# Check TypeScript errors
npm run build

# Fix linting issues
npm run lint
```

**4. Port already in use**
- Vite will automatically find an available port
- Or specify a custom port: `npm run dev -- --port 3000`

### Browser Support
- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
