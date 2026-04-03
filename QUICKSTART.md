# 🚀 Quick Start Guide

## Installation (One-time setup)

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

That's it! The app will open in your browser.

## What You Get

✅ Complete interactive chemistry lab simulation
✅ 4 realistic test tubes with different experiments
✅ Smooth animations using Framer Motion
✅ Responsive design with Tailwind CSS
✅ Full Vietnamese language UI
✅ Educational content about real chemistry

## Features Included

### Test Tube 1 - KNO2 Reaction
- Select 2 correct chemicals from 5 options
- Watch purple color fade
- See brown-red gas bubbles appear
- Wrong selections break the bottle with animation

### Test Tube 2 - FeSO4 + H2SO4
- Learn the danger of shaking acidic solutions
- "Lắc" option triggers failure effects
- "Không lắc" shows correct dark brown ring
- Can retry with knowledge

### Test Tube 3 - NO2 Gas Recognition
- Add KI + H2SO4 loãng
- Yellow-brown liquid appears
- Identify gas color from multiple choice
- Learn about NO2 color change in air

### Test Tube 4 - Safety Lesson
- Strong bubbling and heat effects
- Choose between immediate wash or cooling
- Wrong choice shows dangerous consequences
- Learn proper laboratory safety

## Customizing the Game

### Change Colors
Edit colors in `App.jsx`:
```javascript
liquidColor="bg-purple-400"  // Change primary color
liquidColor="bg-yellow-600"  // Change liquid color
```

### Edit Vietnamese Text
Search for Vietnamese strings in `App.jsx` and update them. Example:
```javascript
title: 'Đúng!'  // Change success message
message: 'Your custom message here'
```

### Add Animations
Modify Framer Motion properties:
```javascript
animate={{ y: [-50, -200], opacity: [0.6, 0] }}
transition={{ duration: 2 }}  // Adjust speed
```

## File Structure

```
├── App.jsx              ← Main component with all logic
├── main.jsx            ← React entry point
├── index.html          ← HTML shell
├── index.css           ← Tailwind imports
├── tailwind.config.js  ← Tailwind customization
├── vite.config.js      ← Build configuration
├── package.json        ← Dependencies
└── README.md          ← Full documentation
```

## What's New in This Version

- **More Realistic Glass Effects**: Gradient and transparency for real look
- **Improved Animations**: Smoother transitions and more visual feedback
- **Better State Management**: Clean React hooks pattern
- **Educational Accuracy**: Based on real chemistry reactions
- **No External CSS Files**: Pure Tailwind utility classes
- **Responsive Design**: Works on desktop and mobile

## Build for Production

```bash
npm run build
npm run preview
```

Output goes to the `dist` folder for deployment.

## Browser Compatibility

- ✅ Chrome/Edge (latest)
- ✅ Firefox (latest)
- ✅ Safari 13+
- ✅ Mobile browsers

## Dependencies

- React 18.2
- Framer Motion 10.16
- Tailwind CSS 3.3
- Vite 4.4

All included in `package.json`.

## Troubleshooting

**Port already in use?**
```bash
npm run dev -- --port 3000
```

**Need to update dependencies?**
```bash
npm update
```

**Build errors?**
```bash
rm -rf node_modules package-lock.json
npm install
npm run build
```

---

Have fun with the chemistry lab! 🧪 For questions, check the README.md file.
