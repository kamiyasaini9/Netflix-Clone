# Netflix Homepage UI Clone

A fully functional Netflix-like homepage built with HTML, CSS, and JavaScript. This is an educational UI recreation that mimics the design patterns and layout of Netflix without reproducing copyrighted content.

## 🎬 Features

### Visual Design
- **Dark Theme**: Netflix-inspired dark background with red (#E50914) accent colors
- **Hero Banner**: Large featured content section with gradient overlay
- **Content Cards**: Interactive cards with hover effects and rating badges
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **Smooth Animations**: Fade-in effects, scale animations, and transitions

### Interactive Features
- **Navigation Bar**: Sticky navbar with search, profile menu, and section links
- **Search Functionality**: Real-time search across all content titles and genres
- **Carousel**: Horizontal scrollable carousel with prev/next buttons
- **Play Button**: Click any item to open a video player modal
- **Hover Effects**: Cards scale and display overlays on hover
- **Scroll Effects**: Navbar opacity changes based on scroll position
- **Profile Menu**: Dropdown menu with account options

### Content Sections
1. **Hero Section**: Featured content with CTA buttons
2. **Trending Now**: Horizontal carousel of trending content
3. **Popular Movies**: Grid layout with 8 movies
4. **TV Shows**: Grid layout with 8 TV series
5. **Footer**: Multiple sections with links and information

## 📁 Project Structure

```
netflix-clone/
├── index.html       # Main HTML file
├── styles.css       # All styling (dark theme, responsive layout)
├── script.js        # JavaScript functionality
└── README.md        # This file
```

## 🚀 How to Use

### Quick Start
1. Open `index.html` in your web browser
2. Explore the interface and interact with elements

### No Installation Required
This is a static website - no build tools or dependencies needed. Simply open the HTML file and start using it!

### File Locations
- **Windows**: `c:\Users\Kamiya\OneDrive\Desktop\task13\netflix-clone\`
- Open `index.html` in any modern web browser

## 🎮 Interactive Features Guide

### Navigation
- **Search Bar**: Type to filter content by title or genre
- **Nav Links**: Click to scroll to different sections
- **Profile Button**: Click the 👤 icon to see profile options

### Content Interaction
- **Hover Over Cards**: Cards scale up and show play button
- **Click Play Button**: Opens a video player modal
- **Carousel Buttons**: Navigate through trending content left/right

### Keyboard Shortcuts
- `Ctrl + F` (or `Cmd + F`): Browser find functionality
- `Escape`: Close video player modal (click outside also works)

## 🎨 Design Elements

### Color Palette
- **Primary Red**: #E50914 (Netflix brand color)
- **Background**: #141414 (dark)
- **Secondary**: #221f1f (darker shade)
- **Text**: #ffffff (white)
- **Hover**: #b20710 (darker red)

### Typography
- Font Family: Segoe UI, Tahoma, Geneva, Verdana, sans-serif
- Titles: 700-900 font weight
- Body Text: 400 font weight

### Responsive Breakpoints
- **Desktop**: 1200px+ (4 columns grid)
- **Tablet**: 768px - 1199px (2-3 columns)
- **Mobile**: Below 768px (1-2 columns)

## 📱 Browser Compatibility

Works on all modern browsers:
- ✅ Chrome/Edge 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Opera 76+

## 🔧 Customization

### Change Colors
Edit the CSS variables in `styles.css`:
```css
:root {
    --primary-color: #E50914;     /* Main red */
    --secondary-color: #221f1f;   /* Dark background */
    --hover-color: #b20710;       /* Hover red */
}
```

### Add More Content
Edit `index.html` and duplicate content cards:
```html
<div class="grid-item" data-rating="8.5">
    <div class="grid-card">
        <div class="card-image" style="background: linear-gradient(...)"></div>
        <div class="card-info">
            <h3>Your Title</h3>
            <p>Year • Genre</p>
        </div>
    </div>
</div>
```

### Modify Carousel Speed
Edit `script.js` transition timing:
```javascript
wrapper.style.transition = 'transform 0.3s ease'; // Change 0.3s
```

## 🎯 Implementation Details

### JavaScript Classes
1. **Carousel**: Handles horizontal scrolling
2. **Navigation**: Section navigation and active states
3. **Search**: Real-time content filtering
4. **VideoPlayer**: Modal video player
5. **HoverEffects**: Card scaling and overlays
6. **ScrollEffects**: Navbar scroll behavior
7. **Profile**: Profile menu dropdown
8. **InfiniteScroll**: Section fade-in animations

### CSS Features
- CSS Grid for responsive layouts
- Flexbox for alignment
- Linear gradients for card backgrounds
- CSS transitions and animations
- Media queries for responsiveness
- CSS variables for theming

## 📝 Disclaimer

This is an **educational UI recreation** created for learning purposes. It is:
- ✅ NOT official Netflix content
- ✅ Uses placeholder/generated content only
- ✅ No streaming functionality
- ✅ No user data collection
- ✅ Open for educational modification

## 🎓 Learning Resources

This project demonstrates:
- HTML semantic structure
- CSS Grid and Flexbox layouts
- Responsive design principles
- JavaScript ES6 classes
- Event handling and DOM manipulation
- CSS animations and transitions
- Intersection Observer API
- LocalStorage usage (if extended)

## 🤝 Contributing

Feel free to enhance this clone by:
- Adding more sections
- Creating additional themes
- Implementing local storage
- Adding keyboard shortcuts
- Improving animations
- Mobile optimization

## 📄 License

Educational use only. Created for learning web development.

---

**Enjoy exploring this Netflix UI Clone!** 🎬✨
