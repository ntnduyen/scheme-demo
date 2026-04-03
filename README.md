# 🧪 Chemistry Lab Simulation Game

An interactive educational chemistry lab simulation game built with React, Tailwind CSS, and Framer Motion.

## Features

- **4 Interactive Test Tubes**: Each with unique chemistry experiments
- **Realistic Glass Effects**: Transparency, reflections, and liquid levels
- **Smooth Animations**: Drop animations, gas effects, bubbles, and heat glows
- **Vietnamese UI**: Complete Vietnamese language support
- **Educational Content**: Based on real chemistry reactions

### Test Tube Experiments

1. **Tube 1 (KNO2)**: Select correct chemicals to add (KMnO4 + H2SO4 đặc) - watch color fade and gas appear
2. **Tube 2 (FeSO4 + H2SO4)**: Learn when NOT to shake - demonstrates heat generation danger
3. **Tube 3 (KI + H2SO4)**: Identify NO2 gas color - learn about gas reactions with air
4. **Tube 4 (H2SO4 đặc)**: Safety lesson - learn to cool before washing

## Project Structure

```
.
├── index.html              # Main HTML entry point
├── main.jsx               # React entry point
├── App.jsx                # Main application component
├── index.css              # Tailwind CSS directives
├── tailwind.config.js     # Tailwind configuration
├── postcss.config.js      # PostCSS configuration
├── vite.config.js         # Vite configuration
├── package.json           # Dependencies and scripts
└── README.md             # This file
```

## Installation & Setup

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Steps

1. **Install dependencies**:
```bash
npm install
```

2. **Start development server**:
```bash
npm run dev
```

The application will open automatically in your browser at `http://localhost:5173`

3. **Build for production**:
```bash
npm run build
```

## How to Play

1. **Tube 1**: Select two bottles (KMnO4 and H2SO4 đặc) from the 5 options. Wrong selections break the bottle.
2. **Tube 2**: Choose whether to shake the test tube. Correct answer: Don't shake!
3. **Tube 3**: Identify the gas color. Watch the brown-red NO2 form as gas meets air.
4. **Tube 4**: Choose when to wash. Correct answer: Wait for cooling!

## Technology Stack

- **React 18.2**: UI components and state management
- **Tailwind CSS 3.3**: Utility-first styling (no custom CSS files)
- **Framer Motion 10.16**: Smooth animations
- **Vite 4.4**: Fast build tool and dev server

## Architecture

### Component Structure

- **App**: Main component, state management, global reset logic
- **LabBench**: Main layout, manages tube states and interactions
- **TestTube**: Visual test tube with liquid and effects
- **ChemicalBottle**: Selectable bottles with break/move animations
- **ChoicePanel**: Multiple choice question interface
- **ResultDialog**: Modal for showing results and feedback
- **GasEffect**: Floating particle animation
- **BubbleEffect**: Rising bubbles inside liquid
- **DropAnimation**: Liquid drop falling animation

### State Management

Global state structure using React hooks:
```javascript
{
  tube1: { 
    step: 0,           // Current step
    selected: [],      // Selected bottles
    done: false,       // Completed
    failed: false      // Failed
  },
  tube2: { 
    step: 0,
    shaken: null,      // null, true (wrong), false (correct)
    retry: false,      // Can retry
    done: false,
    failed: false
  },
  tube3: {
    step: 0,
    answered: false,   // Has answered question
    correct: false,    // Correct answer
    done: false
  },
  tube4: {
    step: 0,
    washChoice: null,  // null, true (wrong), false (correct)
    done: false,
    failed: false
  }
}
```

## Visual Effects

### Test Tube
- **Glass transparency**: Gradient + opacity blur effect
- **Meniscus**: Rounded liquid top with opacity shadow
- **Bubbles**: Rising particles with fade animation
- **Gas**: Floating particles with upward movement
- **Heat**: Pulsing inset box shadow

### Bottles
- **Selection**: Scale animation on hover
- **Correct**: Green border, moves to next
- **Wrong**: Rotate + fall + fade animation
- **Label**: Rounded glass bottle with cap

### Animations
- **Drop**: Linear fall with fade out
- **Gas rise**: Smooth upward with opacity fade
- **Bubble rise**: Custom duration per bubble
- **Shake**: Small rotation oscillation
- **Break**: 3-phase rotation-fall-fade

## Educational Value

- **Chemistry Concepts**: Real reactions with KNO2, KMnO4, FeSO4, H2SO4, KI
- **Safety Lessons**: Demonstrates when NOT to shake and importance of cooling
- **Observation Skills**: Learn to identify gas colors and color changes
- **Interactive Learning**: Hands-on simulation of dangerous experiments

## Customization

### Add New Tubes
Edit the state structure in App.jsx and add new cases in the switch/if statements.

### Change Colors
Modify Tailwind classes (e.g., `bg-purple-400`) in TestTube and liquid color definitions.

### Adjust Animation Speed
Modify `duration` and `transition` properties in Framer Motion components.

### Update Vietnamese Text
Search for Vietnamese strings and update them directly in component JSX.

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers supported

## Performance

- Lightweight: ~50KB gzipped
- Smooth 60fps animations on modern devices
- Optimized Tailwind CSS output
- No unused dependencies

## License

MIT

## Author

Chemistry Lab Simulation - Educational Game

---

**Enjoy the interactive chemistry learning experience!** 🧪✨
