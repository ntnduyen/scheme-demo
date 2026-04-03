# Component Reference Guide

## Component Hierarchy

```
App
└── LabBench
    ├── TestTube (x4)
    │   ├── GasEffect
    │   ├── BubbleEffect
    │   └── DropAnimation
    ├── ChoicePanel
    ├── ChemicalBottle (x5 for Tube 1)
    └── ResultDialog
```

---

## 🧪 TestTube Component

### Props
```javascript
<TestTube
  tubeNum={1}                           // Display number
  liquidColor="bg-purple-400"           // Tailwind color class
  liquidHeight={50}                     // Liquid fill percentage (0-100)
  label="KNO2"                          // Chemical name
  effects={{                            // Optional effects
    bubbles: true,                      // Show bubbles
    gas: true,                          // Show gas particles
    heat: false,                        // Heat glow
    dropping: false                     // Drop animation
  }}
  selected={false}                      // Completion indicator
/>
```

### Visual Details
- **Dimensions**: 80px wide × 192px tall
- **Shape**: Rounded bottom (radius: 24px), flat top
- **Borders**: 2px gray-300
- **Background**: Gradient (blue-100 to transparent to blue-100)
- **Glass Shine**: White gradient on left side (opacity 30%)

### Liquid Behavior
- **Height**: Animated from 0% to 100%
- **Colors Available**:
  - `bg-purple-400` (KMnO4 - purple)
  - `bg-yellow-300` (FeSO4 early - light)
  - `bg-amber-700` (Dark brown ring)
  - `bg-yellow-600` (I2 - amber)
  - `bg-red-600` (Danger - red)

### Effects System
```javascript
// Show gas - floating particles
effects={{ gas: true }}

// Show bubbles rising in liquid
effects={{ bubbles: true }}

// Show heat glow (pulsing inset shadow)
effects={{ heat: true }}

// Show drop falling animation
effects={{ dropping: true }}

// Combined
effects={{ gas: true, bubbles: true, heat: true }}
```

### Animation Triggers
```javascript
// Tube 1 completion
liquidColor="bg-purple-400"
liquidHeight={40}  // Liquid level drops as purple fades
effects={{ gas: true, bubbles: true }}

// Tube 2 failure
effects={{ heat: true, bubbles: true }}  // Shows danger

// Tube 4 reaction
effects={{ heat: true, gas: true, bubbles: true }}
```

---

## 💧 GasEffect Component

### Props
```javascript
<GasEffect
  visible={true}                        // Show/hide
  color="brown-red"                     // Color mode
  intensity={5}                         // Number of particles
/>
```

### Behavior
- Creates N particles based on intensity
- Each particle floats upward over 2 seconds
- Opacity fades: 0.6 → 0
- Y position: -50px → -200px
- Physics: easeOut timing
- Position: Random X, random Y start

### Color Options
- `"brown-red"`: `rgba(101, 67, 33, 0.7)` - NOx gases
- Other: `rgba(200, 150, 100, 0.5)` - Light smoke

### Customization
```javascript
// More intense gas
<GasEffect visible={true} intensity={10} />

// Slower rise
// Modify transition duration in component

// Change color
// Edit backgroundColor values in style
```

---

## 🫧 BubbleEffect Component

### Props
```javascript
<BubbleEffect
  visible={true}                        // Show/hide
  count={8}                             // Number of bubbles
/>
```

### Behavior
- Creates N bubbles of varying sizes
- Rises from bottom to top over 1.5-2s
- Opacity fades: 0.7 → 0
- Y movement: -20px → -200px
- Each bubble offset by 0.15s delay
- Size: 3-7px diameter
- X position: Distributed 20-80% horizontal

### Animation
```javascript
y: [-20, -200]        // Rise distance
opacity: [0.7, 0]     // Fade out
duration: 1.5 + Math.random() * 0.5  // Vary timing
```

### Appearance
- Color: Tan/beige with 80% opacity
- Round shape (border-radius: 50%)
- Inside liquid (pointer-events: none)

---

## 🌧️ DropAnimation Component

### Props
```javascript
<DropAnimation
  visible={true}                        // Show/hide
  duration={1.5}                        // Fall duration
/>
```

### Behavior
- Single drop falls from top
- Linear downward motion (translateY)
- Initial opacity 1 → fades to 0
- Fall distance: 0 → 140px
- Centered above liquid

### Visual
- Width: 8px (w-2)
- Height: 12px (h-3)
- Color: Brown semi-transparent
- Shape: Rounded (full radius)

### Usage in Loop
```javascript
// Show drop animation continuously
{effects.dropping && <DropAnimation visible={true} duration={1.5} />}

// In animation effect, show multiple drops
// Can map over drop array for sequential drops
```

---

## 🍾 ChemicalBottle Component

### Props
```javascript
<ChemicalBottle
  name="KMnO4"                          // Display name
  onSelect={() => {}}                   // Click handler
  broken={false}                        // Already broken?
  moving={false}                        // Moving away?
  correct={false}                       // Correct selection?
/>
```

### Visual Details
- **Size**: 48px wide × 80px tall
- **Shape**: Rounded bottle
- **Cap**: Small gray rectangle at top
- **Label**: White center label with abbreviation
- **Border**: 2px amber-600
- **Background**: Gradient amber (light to medium)

### States

#### Normal
- Border: amber-600 (2px)
- Background: amber-50 to amber-100
- Hover: scale 1.05, shadow
- Cursor: pointer

#### Correct
- Border: green-400 (2px)
- Background: green-50 to green-100
- Shows "Đúng ✓" text
- Animated glow effect

#### Breaking (Wrong)
```javascript
// Animation sequence
animate={{ rotate: [0, -15, -30], y: [0, 20, 40], opacity: [1, 1, 0] }}
transition={{ duration: 0.8 }}
// Shows "Sai ❌" text
```

#### Moving (To next tube)
```javascript
animate={{ x: [0, 40], opacity: [1, 0] }}
transition={{ duration: 0.6 }}
```

### Bottle Structure
```
┌─────────────────┐
│    ▔▔▔▔ (cap)   │
│                 │
│  ┌─────────┐    │
│  │  Name  │    │
│  └─────────┘    │
│                 │
│ (glass bottle)  │
│                 │
└─────────────────┘
```

---

## ❓ ChoicePanel Component

### Props
```javascript
<ChoicePanel
  question="Có lắc ống không?"         // Question text
  options={[                            // Answer options
    { label: "Lắc", value: true },
    { label: "Không lắc", value: false }
  ]}
  onSelect={(value) => {}}              // Click handler
  disabled={false}                      // Disable buttons
/>
```

### Visual
- **Container**: White background, blue-300 border (2px)
- **Padding**: 24px
- **Rounded**: 8px
- **Shadow**: lg
- **Question**: 18px font, bold, centered
- **Options**: Flex wrap with 12px gap

### Button Styling
- **Default**: Blue-500 background
- **Hover**: Blue-600, scale 1.05
- **Active**: Scale 0.95
- **Disabled**: Gray-400
- **Transition**: All 0.3s, transform enabled

### Animation
```javascript
initial={{ opacity: 0, y: 20 }}
animate={{ opacity: 1, y: 0 }}
exit={{ opacity: 0, y: -20 }}
transition={{ duration: 0.3 }}
```

### Example Usage
```javascript
<ChoicePanel
  question="Khí có màu gì?"
  options={[
    { label: "Không màu", value: "colorless" },
    { label: "Xanh nhạt", value: "light-blue" },
    { label: "Nâu đỏ", value: "brown-red" },
    { label: "Vàng lục", value: "yellow-green" }
  ]}
  onSelect={handleAnswer}
/>
```

---

## 🎯 ResultDialog Component

### Props
```javascript
<ResultDialog
  visible={true}                        // Show/hide dialog
  title="Đúng!"                         // Success/Failure title
  message="Multi\nline\nmessage"        // Explanation text
  isCorrect={true}                      // Color mode
  onClose={() => {}}                    // Close handler
/>
```

### Visual
- **Background**: Dark overlay (bg-black opacity 50%)
- **Box**: White background, rounded 8px
- **Border**: 4px (green-400 or red-400)
- **Padding**: 32px
- **Shadow**: 2xl
- **Z-index**: 50 (above all content)

### Content
```
┌──────────────────────────┐
│                          │
│         ✓  or  ✗         │
│      (6xl emoji)         │
│                          │
│      Đúng/Sai!           │
│    (2xl bold heading)    │
│                          │
│  Multi-line message      │
│  with explanation        │
│                          │
│    [Tiếp tục button]     │
│                          │
└──────────────────────────┘
```

### Animation
```javascript
initial={{ opacity: 0, scale: 0.8 }}
animate={{ opacity: 1, scale: 1 }}
exit={{ opacity: 0, scale: 0.8 }}
transition={{ duration: 0.3 }}
```

### Color Modes
- **Correct** (isCorrect=true):
  - Border: green-400
  - Emoji: ✓ (text-green-500, text-6xl)
  
- **Incorrect** (isCorrect=false):
  - Border: red-400
  - Emoji: ✗ (text-red-500, text-6xl)

---

## 🔧 LabBench Component

### Main Layout
```javascript
<div className="w-full max-w-6xl mx-auto p-8">
  {/* Header */}
  <h1>🧪 Phòng Lab Hóa Học</h1>
  
  {/* Tubes Grid */}
  <div className="grid grid-cols-4 gap-6">
    <TestTube ... />
    <TestTube ... />
    <TestTube ... />
    <TestTube ... />
  </div>
  
  {/* Interaction Panel */}
  <div className="mb-8">
    <ChemicalBottles OR ChoicePanel OR ResultDialog />
  </div>
  
  {/* Progress Footer */}
  <div className="text-center">
    Progress: ○ ○ ○ ○
  </div>
</div>
```

### Responsive Grid
- **Desktop**: 4 columns (grid-cols-4)
- **Tablet**: Auto-adapts with gap-6
- **Mobile**: Wraps down (set in Tailwind)

---

## 🎨 Tailwind Color Palette

### Primary Colors Used
```
Purple:     bg-purple-400      (KMnO4)
Yellow:     bg-yellow-300      (Initial FeSO4)
            bg-yellow-600      (I2 iodine)
Amber:      bg-amber-700       (Dark brown ring)
Red:        bg-red-600         (Danger acid)
Green:      bg-green-400       (Success)
            bg-green-100       (Success bg)
Blue:       bg-blue-500        (Buttons)
            bg-blue-100        (Glass shine)
Gray:       bg-gray-400        (Caps)
            bg-gray-300        (Borders)
```

### Key Classes
```
Text Colors:
- text-gray-800   (Primary text)
- text-gray-700   (Secondary)
- text-gray-600   (Tertiary)
- text-green-700  (Success)
- text-red-500    (Error)

Effects:
- opacity-60      (Gas, semi-transparent)
- shadow-lg       (Card shadows)
- shadow-2xl      (Dialog shadow)
- rounded-b-3xl   (Bottle curves)
- rounded-t-sm    (Tube top)
- rounded-full    (Bubbles)

Spacing:
- gap-6           (Tube spacing)
- gap-4           (Component spacing)
- p-8             (Padding)
- mb-8            (Bottom margin)
```

---

## 🚀 Performance Tips

### Animation Optimization
1. Use `will-change` CSS property
2. Limit particle count (intensity ≤ 10)
3. Use transform instead of position changes
4. GPU-accelerated with Framer Motion

### Rendering Optimization
1. Components only re-render when state changes
2. No unnecessary DOM nodes
3. Conditional rendering for effects
4. Map functions key all list items

### Bundle Size
- App.jsx: ~15KB
- Dependencies: ~30KB
- Tailwind CSS: ~20KB (purged)
- Total: ~65KB gzipped

---

## 🔌 Hook Usage

### useState Patterns
```javascript
// Main game state
const [state, dispatch] = useState({...})

// Local UI state
const [brokenBottles, setBrokenBottles] = useState({})
const [dialog, setDialog] = useState(null)
```

### useCallback Patterns
```javascript
// Memoize handlers to prevent child re-renders
const handleTube1Selection = useCallback((bottleName) => {
  // Logic here
}, [state.tube1.selected, dispatch])
```

---

## 📱 Responsive Design

### Breakpoints (Tailwind Default)
- **sm**: 640px
- **md**: 768px
- **lg**: 1024px
- **xl**: 1280px
- **2xl**: 1536px

### Current Layout
- Grid 4 columns on desktop
- Auto-wraps on smaller screens
- Max-width 6xl (1152px)
- Centered with mx-auto

### To Add Mobile Breakpoint
```javascript
// In LabBench
<div className="grid grid-cols-4 md:grid-cols-2 sm:grid-cols-1 gap-6">
```

---

## 🐛 Debugging Tips

### Check State
```javascript
console.log('Current state:', state)
```

### Check Updates
```javascript
// In dispatch handler
dispatch(action => {
  console.log('Dispatch action:', action)
  return newState
})
```

### Check Animations
- Open DevTools → Elements
- Inspect component render
- Check Framer Motion properties
- Look for z-index conflicts

### Common Issues
1. **Animation not playing**: Check `visible` prop
2. **Component not showing**: Check state/conditional render
3. **Styling not applying**: Check Tailwind class names
4. **Performance lag**: Reduce particle intensity

---

This is a complete component reference for customization and development!
