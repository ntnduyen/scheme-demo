# Game Mechanics Documentation

## Test Tube 1: KNO2 Oxidation Reaction

### Initial State
- Brown KNO2 solid in test tube
- 5 chemical bottles available

### Bottles Available
1. **KMnO4** (Purple) ✓ CORRECT
2. **HCl** (Colorless) ✗ Wrong
3. **K2SO4** (Colorless) ✗ Wrong
4. **H2SO4 đặc** (Colorless) ✓ CORRECT
5. **H2SO4 loãng** (Colorless) ✗ Wrong

### Correct Sequence
1. Select **KMnO4** (purple liquid added)
2. Select **H2SO4 đặc** (concentrated sulfuric acid)

### Chemistry Behind It
- KNO2 + 2KMnO4 + 3H2SO4 → Complex oxidation
- Purple KMnO4 gets reduced (color fades)
- Nitrogen oxides (NOx) produced (brown-red gas)

### Visual Effects
- Dropping animation (liquid drop falls)
- Bubble animation (air bubbles rise)
- Gas effect (brown-red particles float up)
- Color fade from purple to clear
- Final message: "Mất màu tím, xuất hiện sủi bọt khí màu nâu đỏ"

### Wrong Answers
- Any bottle not in CORRECT list causes break animation
- Bottle rotates + falls + fades out
- "Sai ❌" text appears
- Can try again immediately

---

## Test Tube 2: FeSO4 & Heat Safety Lesson

### Initial State
- FeSO4 solution (light yellow-green)
- Ready to add H2SO4 đặc

### Steps (Automatic)
1. FeSO4 added to tube
2. H2SO4 đặc slowly dripped along tube wall

### Critical Question
**"Có lắc ống nghiệm không?"**
- Translation: "Should we shake the test tube?"

### Option A: "Lắc" (Shake)
**WRONG CHOICE**
- Causes exothermic reaction acceleration
- Heat glow effect activates
- Liquid becomes dark/cloudy
- Brown color fades or becomes turbid
- Message: "Dung dịch bị nóy lên, màu nâu tan mất hoặc vẩn đục..."
- Can retry after failure

### Option B: "Không lắc" (Don't Shake)
**CORRECT CHOICE**
- Slow reaction allows control
- Dark brown ring forms between layers
- Shows stratification effect
- Message: "Xuất hiện một vòng tròn màu nâu đậm..."
- Proceeds to next tube

### Retry Mechanism
- When wrong answer chosen, get failure dialog
- Click "Tiếp tục" button
- Tube 2 resets completely
- Auto-adds chemicals again
- Does NOT ask question again
- Shows correct result immediately

### Chemistry
- FeSO4 + H2SO4(conc) → Exothermic reaction
- Heat accelerates decomposition
- Brown color = Fe³⁺ oxidation
- Proper contact without mixing prevents runaway reaction

---

## Test Tube 3: NO/NO2 Gas Color Recognition

### Initial State
- KNO2 in tube
- Ready for reactions

### Steps (Automatic)
1. KI (potassium iodide) added
2. H2SO4 loãng (dilute) added (1 drop)

### Visual Changes
- Liquid turns yellow-brown
- Initial gas is colorless (NO)
- Gas cloud question mark appears above tube

### The Question
**"Khí có màu gì?"**
- Translation: "What color is the gas?"

### Answer Options
1. "Không màu" (Colorless) ✗ WRONG
2. "Xanh nhạt" (Light blue) ✗ WRONG
3. "Nâu đỏ" (Brown-red) ✓ CORRECT
4. "Vàng lục" (Yellow-green) ✗ WRONG

### If WRONG Answer
- "Sai" text appears
- Question mark disappears from gas
- Brown-red gas reveals
- Educational message: "Khí không màu gặp không khí lập tức chuyển thành màu nâu đỏ (NO2)."
- Tube still marked as complete

### If CORRECT Answer
- "Đúng ✓" appears
- Brown-red gas effect visible
- Same educational message shows
- Proceeds to tube 4

### Chemistry
- KNO2 + HI + H2SO4 → NO (colorless) + I2 (brown) + other products
- NO is colorless but immediately forms NO2 in air
- 2NO + O2 → 2NO2 (brown-red)
- This is why NO always appears brown-red

### Educational Value
- Teaches gas identification
- Shows importance of atmospheric conditions
- Demonstrates oxidation in air
- NOx pollution concept

---

## Test Tube 4: Acid Temperature Safety

### Initial State
- KNO2 in tube
- Tube tilted slightly
- H2SO4 đặc ready to add

### Automatic Effects
- Strong bubbling visible
- Brown-red gas production
- Heat glow animation activates
- Shimmer effect shows temperature

### The Question
**"Rửa ống nghiệm ngay?"**
- Translation: "Wash the test tube immediately?"

### Option A: "Rửa ngay" (Wash Immediately)
**WRONG & DANGEROUS**
- Splash animation plays
- Crack effect shows
- Gas burst animation
- Failure message:
  ```
  "Axit bị bắn ngược... gây bỏng hóa chất..."
  "Ống nghiệm có thể nứt, vỡ..."
  "Khí độc NO2 thoát ra..."
  ```
- Marked as FAILED
- Shows danger prominently

### Option B: "Chờ nguội" (Wait to Cool)
**CORRECT & SAFE**
- Success message:
  ```
  "Thao tác an toàn hơn..."
  ```
- Marked as COMPLETED
- Demonstrates proper lab procedure

### Chemistry Behind It
- H2SO4(conc) + organic/inorganic matter → Exothermic
- Rapid water addition to hot acid causes steam explosion
- Acid spatters (exothermic mixing)
- Must cool before washing
- Temperature danger from vigorous reaction

### Safety Lesson
- Never mix hot acid with cold water
- Always cool reactive vessels first
- Wear proper PPE
- Proper disposal procedures
- Contains toxic NO2 gas

### Real-World Application
- Based on actual laboratory accident scenarios
- Teaches consequence of improper procedures
- Emphasizes safety protocols
- Demonstrates why training matters

---

## Game Progression

### Completion States

```
Tube 1 → Tube 2 → Tube 3 → Tube 4 → Complete!

○ Not Started
◐ In Progress
✓ Completed
✗₂ Failed (can retry - Tube 2 only)
✗ Failed (fatal - Tube 4)
```

### Progress Display
- Bottom of screen shows 4 circles: ○ or ✓
- Updates as each tube completes
- Final message when all 4 done

### UI Flow

**Initial**: All 4 tubes visible with empty state
```
[Ống 1] [Ống 2] [Ống 3] [Ống 4]
(empty) (empty) (empty) (empty)
```

**During**: Active tube shows interaction panel
```
[Ống 1] [Ống 2] [Ống 3] [Ống 4]
(filled)(empty) (empty) (empty)
        ↓
    [Interaction Panel]
```

**Complete**: All tubes filled, celebration message
```
[Ống 1] [Ống 2] [Ống 3] [Ống 4]
(✓)     (✓)     (✓)     (✓)
        ↓
    🎉 Hoàn Thành Tất Cả!
```

---

## UI Components in Detail

### TestTube Visual
- **Glass effect**: Gradient from blue-tinted to transparent
- **Liquid**: Dynamic height, color-coded per state
- **Cap**: Small rounded top (rim)
- **Shine**: Left side white gradient (reflection)
- **Meniscus**: Rounded dark top on liquid surface
- **Effects**: Conditional bubbles, gas, heat glow

### Chemical Bottle
- **Container**: Rounded bottle shape with cap
- **Cap**: Small gray rounded rectangle at top
- **Label**: White centered label with abbreviated name
- **States**:
  - Normal: Amber border, hover scale 1.05
  - Correct: Green border, semi-transparent
  - Breaking: Rotate -30°, fall 40px, fade out

### Dialog Results
- **Background**: Dark semi-transparent overlay
- **Box**: White with colored border (green=success, red=fail)
- **Content**:
  - Large emoji (✓ or ✗)
  - Heading
  - Message (up to 3 lines)
  - "Tiếp tục" button
- **Animation**: Scale in from 0.8 to 1.0

---

## Scoring/Progression

### No Traditional Score
- Game focuses on learning, not scoring
- Progression is task-based
- Visual feedback (color, animation) shows success
- Educational messages provide closure

### Completion Metrics
- 4/4 Tubes completed = Full victory
- Can see which tubes are done
- Reset button allows replay

### Feedback System
- Wrong answers: Red dialog, explanation
- Correct answers: Green dialog with encouragement
- Heat effects: Visual indicators of danger
- Animations: Reinforce learning

---

## Accessibility & UX

### Vietnamese Language
- All text in Vietnamese
- Clear, educational terminology
- Transliterations provided where needed

### Color Coding
- Purple = KMnO4 (reductant)
- Brown-red = NOx gases (products)
- Yellow-brown = I2 + iodine reactions
- Green = Success
- Red = Failure

### Feedback Loop
- Every interaction gets immediate response
- Visual + text feedback combined
- Educational messages explain "why"
- Can't skip to next until current complete

---

## Technical Notes

### Animation Performance
- Using Framer Motion for smooth 60fps
- GPU-accelerated transforms
- No jank or lag
- Mobile-friendly

### State Management
- React hooks (useState)
- Immutable state updates
- Single dispatch pattern
- Clear state transitions

### Styling
- Tailwind CSS utilities only
- No custom CSS files
- Responsive design
- Dark mode compatible (optional)

---

## Author Notes

This simulation balances:
- **Accuracy**: Real chemical reactions
- **Safety**: Teaches proper lab procedures
- **Engagement**: Interactive gameplay
- **Education**: Meaningful learning outcomes

Perfect for:
- Chemistry students (middle to high school)
- Safety training
- Distance learning
- Interactive demonstrations
- Lab simulation practice

---

**Last Updated**: 2024
**Language**: Vietnamese
**Target Audience**: Students 14-18 years old
**Complexity**: Intermediate Chemistry
