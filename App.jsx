import React, { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

/**
 * Chemical Lab Simulation Game - Vietnam
 * React + Tailwind CSS + Framer Motion
 */

// ============= COMPONENTS =============

/**
 * GasEffect - Floating gas particles animation
 */
const GasEffect = ({ visible, color = 'brown-red', intensity = 5 }) => {
  if (!visible) return null;

  const particles = Array.from({ length: intensity }).map((_, i) => ({
    id: i,
    delay: i * 0.1,
    duration: 2 + Math.random(),
  }));

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden rounded-full">
      {particles.map((particle) => (
        <motion.div
          key={particle.id}
          className="absolute w-4 h-4 rounded-full opacity-60"
          style={{
            backgroundColor: color === 'brown-red' ? 'rgba(101, 67, 33, 0.7)' : 'rgba(200, 150, 100, 0.5)',
            left: `${20 + Math.random() * 60}%`,
            bottom: `${10 + Math.random() * 20}%`,
          }}
          animate={{
            y: [-50, -200],
            opacity: [0.6, 0],
          }}
          transition={{
            duration: particle.duration,
            delay: particle.delay,
            ease: 'easeOut',
          }}
        />
      ))}
    </div>
  );
};

/**
 * BubbleEffect - Rising bubbles inside liquid
 */
const BubbleEffect = ({ visible, count = 8 }) => {
  if (!visible) return null;

  const bubbles = Array.from({ length: count }).map((_, i) => ({
    id: i,
    delay: i * 0.15,
    size: 3 + Math.random() * 4,
    left: 20 + Math.random() * 60,
  }));

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden rounded-b-2xl">
      {bubbles.map((bubble) => (
        <motion.div
          key={bubble.id}
          className="absolute rounded-full opacity-70"
          style={{
            width: bubble.size,
            height: bubble.size,
            backgroundColor: 'rgba(200, 180, 160, 0.8)',
            left: `${bubble.left}%`,
            bottom: 0,
          }}
          animate={{
            y: [-20, -200],
            opacity: [0.7, 0],
          }}
          transition={{
            duration: 1.5 + Math.random() * 0.5,
            delay: bubble.delay,
            ease: 'easeOut',
          }}
        />
      ))}
    </div>
  );
};

/**
 * DropAnimation - Liquid drop falling into test tube
 */
const DropAnimation = ({ visible, duration = 1.5 }) => {
  if (!visible) return null;

  return (
    <motion.div
      className="absolute w-2 h-3 rounded-full pointer-events-none"
      style={{
        backgroundColor: 'rgba(150, 80, 30, 0.8)',
        left: '50%',
        top: '-20px',
        marginLeft: '-4px',
      }}
      animate={{
        y: [0, 140],
        opacity: [1, 1, 0],
      }}
      transition={{
        duration,
        ease: 'easeIn',
      }}
    />
  );
};

/**
 * TestTube - Visual test tube with liquid and effects
 */
const TestTube = ({ tubeNum, liquidColor, liquidHeight, label, effects, selected }) => {
  return (
    <div className="flex flex-col items-center gap-4">
      {/* Test Tube Container */}
      <div className="relative w-20 h-48 rounded-b-3xl rounded-t-sm border-2 border-gray-300 bg-gradient-to-r from-blue-100 via-transparent to-blue-100 shadow-lg overflow-hidden">
        {/* Glass shine effect */}
        <div className="absolute top-0 left-0 w-1/3 h-full bg-gradient-to-r from-white to-transparent opacity-30 rounded-t-sm pointer-events-none" />

        {/* Liquid */}
        <motion.div
          className={`absolute bottom-0 w-full transition-all duration-500 rounded-t-3xl ${liquidColor}`}
          style={{
            height: `${liquidHeight}%`,
          }}
          initial={{ height: 0 }}
          animate={{ height: `${liquidHeight}%` }}
        >
          {/* Meniscus effect */}
          <div className="absolute top-0 left-0 right-0 h-2 bg-black opacity-10 rounded-t-full" />

          {/* Bubble effect inside liquid */}
          {effects?.bubbles && <BubbleEffect visible={true} count={6} />}
        </motion.div>

        {/* Gas effect above liquid */}
        {effects?.gas && <GasEffect visible={true} color="brown-red" intensity={4} />}

        {/* Heat glow effect */}
        {effects?.heat && (
          <motion.div
            className="absolute inset-0 rounded-b-3xl pointer-events-none"
            animate={{
              boxShadow: [
                'inset 0 0 0px rgba(255, 100, 50, 0)',
                'inset 0 0 20px rgba(255, 100, 50, 0.4)',
                'inset 0 0 0px rgba(255, 100, 50, 0)',
              ],
            }}
            transition={{ duration: 1, repeat: Infinity }}
          />
        )}

        {/* Drop animation */}
        {effects?.dropping && <DropAnimation visible={true} duration={1.5} />}
      </div>

      {/* Label */}
      <div className="text-center">
        <p className="text-sm font-semibold text-gray-700">Ống {tubeNum}</p>
        {label && <p className="text-xs text-gray-500 mt-1">{label}</p>}
      </div>

      {/* Status indicator */}
      <div className="flex gap-1">
        {selected && <span className="text-xs px-2 py-1 bg-green-100 text-green-700 rounded">✓ Hoàn</span>}
      </div>
    </div>
  );
};

/**
 * ChemicalBottle - Selectable bottle with break animation
 */
const ChemicalBottle = ({ name, onSelect, broken = false, moving = false, correct = false }) => {
  return (
    <motion.div
      className="flex flex-col items-center cursor-pointer"
      animate={
        broken
          ? { rotate: [0, -15, -30], y: [0, 20, 40], opacity: [1, 1, 0] }
          : moving
            ? { x: [0, 40], opacity: [1, 0] }
            : { scale: [1, 1.05, 1] }
      }
      transition={broken ? { duration: 0.8 } : moving ? { duration: 0.6 } : { duration: 0.3 }}
      onAnimationComplete={broken || moving ? () => onSelect?.() : undefined}
    >
      {/* Bottle */}
      <div
        onClick={onSelect}
        className={`relative w-12 h-20 rounded-b-3xl rounded-t-xl border-2 mb-2 transition-all ${
          correct
            ? 'border-green-400 bg-gradient-to-b from-green-50 to-green-100'
            : 'border-amber-600 bg-gradient-to-b from-amber-50 to-amber-100 hover:shadow-lg'
        }`}
      >
        {/* Bottle cap */}
        <div className="absolute -top-2 left-1/2 transform -translate-x-1/2 w-6 h-3 bg-gray-400 rounded-t-md border border-gray-500" />

        {/* Label */}
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-8 h-6 bg-white border border-gray-300 rounded text-center">
          <p className="text-xs font-bold text-gray-700 leading-tight">{name.split('\n')[0]?.slice(0, 3)}</p>
        </div>
      </div>

      {/* Name */}
      <p className="text-xs font-semibold text-gray-700 text-center">{name}</p>

      {/* Breaking text */}
      {broken && (
        <motion.p
          className="text-sm font-bold text-red-500 mt-2"
          animate={{ scale: [1, 1.5, 1], opacity: [1, 1, 0] }}
          transition={{ duration: 0.8 }}
        >
          Sai ❌
        </motion.p>
      )}

      {/* Success text */}
      {correct && <p className="text-sm font-bold text-green-500 mt-2">Đúng ✓</p>}
    </motion.div>
  );
};

/**
 * ChoicePanel - Multiple choice buttons
 */
const ChoicePanel = ({ question, options, onSelect, disabled = false }) => {
  return (
    <motion.div
      className="bg-white border-2 border-blue-300 rounded-lg p-6 shadow-lg"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.3 }}
    >
      <p className="text-lg font-semibold text-center mb-4 text-gray-800">{question}</p>
      <div className="flex gap-3 flex-wrap justify-center">
        {options.map((option, idx) => (
          <button
            key={idx}
            onClick={() => onSelect(option.value)}
            disabled={disabled}
            className="px-4 py-2 bg-blue-500 hover:bg-blue-600 disabled:bg-gray-400 text-white rounded-lg font-semibold transition-all transform hover:scale-105 active:scale-95"
          >
            {option.label}
          </button>
        ))}
      </div>
    </motion.div>
  );
};

/**
 * ResultDialog - Show result with explanation
 */
const ResultDialog = ({ visible, title, message, isCorrect, onClose }) => {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            className={`bg-white rounded-lg p-8 max-w-md text-center shadow-2xl border-4 ${
              isCorrect ? 'border-green-400' : 'border-red-400'
            }`}
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
          >
            <div className={`text-6xl mb-4 ${isCorrect ? 'text-green-500' : 'text-red-500'}`}>
              {isCorrect ? '✓' : '✗'}
            </div>
            <h2 className="text-2xl font-bold mb-3 text-gray-800">{title}</h2>
            <p className="text-gray-700 mb-6 whitespace-pre-line">{message}</p>
            <button
              onClick={onClose}
              className="px-6 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg font-semibold transition-all"
            >
              Tiếp tục
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

/**
 * LabBench - Main layout component
 */
const LabBench = ({ state, dispatch }) => {
  const [brokenBottles, setBrokenBottles] = useState({});
  const [dialog, setDialog] = useState(null);

  // ==================== TUBE 1: KNO2 + Selection ====================
  const handleTube1Selection = useCallback(
    (bottleName) => {
      const correctChoices = ['KMnO4', 'H2SO4 đặc'];

      if (!correctChoices.includes(bottleName)) {
        // Wrong selection
        setBrokenBottles((prev) => ({ ...prev, [bottleName]: true }));
        setTimeout(() => {
          setBrokenBottles((prev) => ({ ...prev, [bottleName]: false }));
        }, 1000);
        return;
      }

      // Correct choice
      dispatch({
        type: 'UPDATE_TUBE',
        payload: {
          tubeNum: 1,
          data: { selected: [...state.tube1.selected, bottleName] },
        },
      });

      // If both correct choices are selected, complete tube 1
      if (!state.tube1.selected.includes(bottleName)) {
        const updatedSelected = [...state.tube1.selected, bottleName];
        if (updatedSelected.length === 2) {
          setTimeout(() => {
            setDialog({
              tube: 1,
              title: 'Thành công!',
              message: 'Mất màu tím, xuất hiện sủi bọt khí màu nâu đỏ',
              isCorrect: true,
            });
          }, 500);
        }
      }
    },
    [state.tube1.selected, dispatch]
  );

  const closeTube1Dialog = () => {
    setDialog(null);
    dispatch({
      type: 'UPDATE_TUBE',
      payload: { tubeNum: 1, data: { done: true } },
    });
  };

  // ==================== TUBE 2: Shaking Choice ====================
  const handleTube2Shaking = useCallback(
    (shouldShake) => {
      if (shouldShake) {
        // Wrong - shaking causes failure
        setDialog({
          tube: 2,
          title: 'Sai!',
          message: 'Dung dịch bị nóy lên, màu nâu tan mất hoặc vẩn đục...',
          isCorrect: false,
        });
        dispatch({
          type: 'UPDATE_TUBE',
          payload: { tubeNum: 2, data: { shaken: true, retry: true } },
        });
      } else {
        // Correct - don't shake
        setDialog({
          tube: 2,
          title: 'Thành công!',
          message: 'Xuất hiện một vòng tròn màu nâu đậm...',
          isCorrect: true,
        });
        dispatch({
          type: 'UPDATE_TUBE',
          payload: { tubeNum: 2, data: { shaken: false, done: true } },
        });
      }
    },
    [dispatch]
  );

  const closeTube2Dialog = () => {
    if (dialog?.isCorrect) {
      setDialog(null);
    } else {
      // Retry - reset for replay without asking again
      setDialog(null);
      dispatch({
        type: 'UPDATE_TUBE',
        payload: {
          tubeNum: 2,
          data: { step: 0, shaken: null, retry: false, done: true },
        },
      });
    }
  };

  // ==================== TUBE 3: Gas Color Question ====================
  const handleTube3Answer = useCallback(
    (answer) => {
      const correct = answer === 'brown-red';

      if (correct) {
        setDialog({
          tube: 3,
          title: 'Đúng!',
          message:
            'Khí không màu gặp không khí lập tức chuyển thành màu nâu đỏ (NO2).',
          isCorrect: true,
        });
      } else {
        setDialog({
          tube: 3,
          title: 'Sai!',
          message:
            'Khí không màu gặp không khí lập tức chuyển thành màu nâu đỏ (NO2).',
          isCorrect: false,
        });
      }

      dispatch({
        type: 'UPDATE_TUBE',
        payload: {
          tubeNum: 3,
          data: { answered: true, correct },
        },
      });
    },
    [dispatch]
  );

  const closeTube3Dialog = () => {
    setDialog(null);
    if (dialog?.isCorrect) {
      dispatch({
        type: 'UPDATE_TUBE',
        payload: { tubeNum: 3, data: { done: true } },
      });
    }
  };

  // ==================== TUBE 4: Wash Immediately Question ====================
  const handleTube4Wash = useCallback(
    (washNow) => {
      if (washNow) {
        // Wrong - washing immediately causes danger
        setDialog({
          tube: 4,
          title: 'Sai - Nguy Hiểm!',
          message: 'Axit bị bắn ngược... gây bỏng hóa chất...\nỐng nghiệm có thể nứt, vỡ...\nKhí độc NO2 thoát ra...',
          isCorrect: false,
        });
        dispatch({
          type: 'UPDATE_TUBE',
          payload: { tubeNum: 4, data: { washChoice: true, failed: true } },
        });
      } else {
        // Correct - wait to cool
        setDialog({
          tube: 4,
          title: 'Đúng!',
          message: 'Thao tác an toàn hơn...',
          isCorrect: true,
        });
        dispatch({
          type: 'UPDATE_TUBE',
          payload: { tubeNum: 4, data: { washChoice: false, done: true } },
        });
      }
    },
    [dispatch]
  );

  const closeTube4Dialog = () => {
    setDialog(null);
    if (dialog?.isCorrect) {
      // Keep done state
    } else {
      // Keep failed state - can retry if needed
    }
  };

  // Render based on tube state
  const getTubeContent = () => {
    if (!state.tube1.done) {
      return (
        <div className="flex flex-wrap gap-4 justify-center">
          {['KMnO4', 'HCl', 'K2SO4', 'H2SO4 đặc', 'H2SO4 loãng'].map((bottle) => (
            <ChemicalBottle
              key={bottle}
              name={bottle}
              broken={brokenBottles[bottle] || false}
              correct={state.tube1.selected.includes(bottle)}
              onSelect={() => handleTube1Selection(bottle)}
            />
          ))}
        </div>
      );
    }

    if (!state.tube2.done) {
      return (
        <ChoicePanel
          question="Có lắc ống nghiệm không?"
          options={[
            { label: 'Lắc', value: true },
            { label: 'Không lắc', value: false },
          ]}
          onSelect={handleTube2Shaking}
        />
      );
    }

    if (!state.tube3.done) {
      return (
        <ChoicePanel
          question="Khí có màu gì?"
          options={[
            { label: 'Không màu', value: 'colorless' },
            { label: 'Xanh nhạt', value: 'light-blue' },
            { label: 'Nâu đỏ', value: 'brown-red' },
            { label: 'Vàng lục', value: 'yellow-green' },
          ]}
          onSelect={handleTube3Answer}
        />
      );
    }

    if (!state.tube4.done) {
      return (
        <ChoicePanel
          question="Rửa ống nghiệm ngay?"
          options={[
            { label: 'Rửa ngay', value: true },
            { label: 'Chờ nguội', value: false },
          ]}
          onSelect={handleTube4Wash}
        />
      );
    }

    return (
      <motion.div
        className="text-center py-8 bg-green-100 rounded-lg border-2 border-green-500"
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
      >
        <p className="text-2xl font-bold text-green-700">🎉 Hoàn Thành Tất Cả!</p>
        <p className="text-gray-700 mt-2">Bạn đã thành công với tất cả 4 ống!</p>
      </motion.div>
    );
  };

  return (
    <div className="w-full max-w-6xl mx-auto p-8 bg-gradient-to-b from-blue-50 to-white rounded-xl shadow-2xl">
      <h1 className="text-4xl font-bold text-center mb-2 text-gray-800">🧪 Phòng Lab Hóa Học</h1>
      <p className="text-center text-gray-600 mb-8">Interactive Chemistry Simulation</p>

      {/* Tubes Display */}
      <div className="grid grid-cols-4 gap-6 mb-12 p-6 bg-white rounded-lg border border-gray-200">
        <TestTube
          tubeNum={1}
          liquidColor="bg-purple-400"
          liquidHeight={state.tube1.done ? 40 : 50}
          label="KNO2"
          effects={{
            gas: state.tube1.done,
            bubbles: state.tube1.done,
          }}
          selected={state.tube1.done}
        />
        <TestTube
          tubeNum={2}
          liquidColor={state.tube2.done ? 'bg-amber-700' : 'bg-yellow-300'}
          liquidHeight={state.tube2.done ? 60 : 50}
          label="FeSO4+H2SO4"
          effects={{
            heat: state.tube2.retry,
            bubbles: state.tube2.retry,
          }}
          selected={state.tube2.done}
        />
        <TestTube
          tubeNum={3}
          liquidColor="bg-yellow-600"
          liquidHeight={state.tube3.done ? 45 : 50}
          label="KI+H2SO4"
          effects={{
            gas: state.tube3.done,
          }}
          selected={state.tube3.done}
        />
        <TestTube
          tubeNum={4}
          liquidColor="bg-red-600"
          liquidHeight={state.tube4.done ? 30 : 50}
          label="H2SO4 đặc"
          effects={{
            heat: state.tube4.failed,
            gas: state.tube4.failed || state.tube4.done,
            bubbles: true,
          }}
          selected={state.tube4.done}
        />
      </div>

      {/* Interaction Panel */}
      <div className="mb-8">{getTubeContent()}</div>

      {/* Dialog */}
      <ResultDialog
        visible={!!dialog}
        title={dialog?.title || ''}
        message={dialog?.message || ''}
        isCorrect={dialog?.isCorrect || false}
        onClose={
          dialog?.tube === 1
            ? closeTube1Dialog
            : dialog?.tube === 2
              ? closeTube2Dialog
              : dialog?.tube === 3
                ? closeTube3Dialog
                : closeTube4Dialog
        }
      />

      {/* Footer */}
      <div className="text-center mt-8 text-sm text-gray-600">
        Progress: {state.tube1.done ? '✓' : '○'} {state.tube2.done ? '✓' : '○'} {state.tube3.done ? '✓' : '○'}{' '}
        {state.tube4.done ? '✓' : '○'}
      </div>
    </div>
  );
};

/**
 * Main App Component
 */
export default function App() {
  const [state, dispatch] = useState({
    tube1: { step: 0, selected: [], done: false, failed: false },
    tube2: { step: 0, shaken: null, retry: false, done: false, failed: false },
    tube3: { step: 0, answered: false, correct: false, done: false },
    tube4: { step: 0, washChoice: null, done: false, failed: false },
  });

  const handleDispatch = (action) => {
    if (action.type === 'UPDATE_TUBE') {
      const { tubeNum, data } = action.payload;
      const tubeKey = `tube${tubeNum}`;
      dispatch((prev) => ({
        ...prev,
        [tubeKey]: { ...prev[tubeKey], ...data },
      }));
    } else if (action.type === 'RESET_ALL') {
      dispatch({
        tube1: { step: 0, selected: [], done: false, failed: false },
        tube2: { step: 0, shaken: null, retry: false, done: false, failed: false },
        tube3: { step: 0, answered: false, correct: false, done: false },
        tube4: { step: 0, washChoice: null, done: false, failed: false },
      });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 via-purple-50 to-pink-100 p-8">
      <LabBench state={state} dispatch={handleDispatch} />

      {/* Reset Button */}
      <div className="text-center mt-12">
        <button
          onClick={() => handleDispatch({ type: 'RESET_ALL' })}
          className="px-6 py-3 bg-red-500 hover:bg-red-600 text-white font-bold rounded-lg shadow-lg transition-all transform hover:scale-105 active:scale-95"
        >
          🔄 Reset Toàn Bộ
        </button>
      </div>
    </div>
  );
}
