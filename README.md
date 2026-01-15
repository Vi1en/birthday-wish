# Birthday Wish Website 💕

A beautiful, modern, and interactive birthday wish website created with love.

## Features

- ✨ **Smooth Animations**: Fade-ins, floating elements, and parallax effects
- 💝 **Interactive Elements**: Clickable surprise button with confetti and love messages
- 📱 **Responsive Design**: Works beautifully on both mobile and desktop
- 🎨 **Warm Color Palette**: Soft pinks, gold accents, and pastel gradients
- 💌 **Personal Touch**: Typing animation for the heartfelt message
- 🎵 **Background Music**: Optional music toggle (requires user interaction)

## Customization Guide

### Changing the Text

1. **Hero Section**: Edit the text in `index.html`:
   - Line 20: Main title "Happy Birthday, My Love ❤️"
   - Line 21: Subtitle "From your forever person — Jeshmean"

2. **Message Section**: Edit the `typingText` variable in `script.js` (around line 3) to customize the birthday letter.

3. **Final Section**: Edit the text in `index.html`:
   - Line 73: Final message
   - Line 74: Subtitle
   - Line 75: Signature

### Adding Your Own Images

Replace the placeholder gallery items in `index.html` (lines 37-72) with your actual images:

```html
<div class="gallery-item" data-image="1">
    <img src="path/to/your/image.jpg" alt="Memory 1">
    <div class="gallery-overlay">
        <p>Your memory description</p>
    </div>
</div>
```

Then update the CSS in `styles.css` to style the images properly:

```css
.gallery-item img {
    width: 100%;
    height: 100%;
    object-fit: cover;
}
```

### Customizing Colors

Edit the CSS variables in `styles.css` (lines 10-20) to match your preferred color scheme:

```css
:root {
    --primary-pink: #ff6b9d;
    --soft-pink: #ffb3d1;
    --deep-blue: #2c3e50;
    --gold: #ffd700;
    /* ... etc */
}
```

### Adding Background Music

Replace the audio source in `index.html` (line 78) with your own music file:

```html
<audio id="background-music" loop>
    <source src="path/to/your/music.mp3" type="audio/mpeg">
</audio>
```

### Customizing Surprise Messages

Edit the `surpriseMessages` array in `script.js` (around line 100) to add your own love quotes and messages.

## How to Use

1. Open `index.html` in a web browser
2. For best experience, use a local server (e.g., VS Code Live Server, Python's `http.server`, etc.)
3. Customize the content, images, and colors as needed
4. Share with your loved one! ❤️

## Browser Compatibility

- Modern browsers (Chrome, Firefox, Safari, Edge)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Notes

- The background music requires user interaction due to browser autoplay policies
- Images are currently placeholders - replace them with your own photos
- All animations are smooth and performant, using CSS transforms and requestAnimationFrame

---

Made with ❤️ for a special someone
