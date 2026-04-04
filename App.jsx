import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const TOTAL_DROPS = 8;
const DROP_INTERVAL_MS = 420;
const INITIAL_KMNO4_LEVEL = 24;
const TARGET_LIQUID_LEVEL = 42;
const KNO2_LEVEL_GAIN = TARGET_LIQUID_LEVEL - INITIAL_KMNO4_LEVEL;
const LEVEL_PER_DROP = KNO2_LEVEL_GAIN / TOTAL_DROPS;
const CHEMICAL_OPTIONS = [
  { id: 'kmno4', label: 'KMnO₄', correct: true, liquidClass: 'bg-violet-500', placedClass: 'left-[24%]' },
  { id: 'hcl', label: 'HCl', correct: false, liquidClass: 'bg-slate-100', placedClass: '' },
  { id: 'k2so4', label: 'K₂SO₄', correct: false, liquidClass: 'bg-slate-100', placedClass: '' },
  { id: 'h2so4-dac', label: 'H₂SO₄ đặc', correct: true, liquidClass: 'bg-slate-100', placedClass: 'left-[66%]' },
  { id: 'h2so4-loang', label: 'H₂SO₄ loãng', correct: false, liquidClass: 'bg-slate-100', placedClass: '' },
];

function Drop({ id }) {
  return (
    <motion.span
      key={id}
      className="absolute left-[calc(50%+0.35rem)] -translate-x-1/2 top-[6.55rem] w-2.5 h-3.5 rounded-full bg-cyan-100 border border-cyan-200/80"
      initial={{ y: 0, opacity: 0.95, scale: 0.95 }}
      animate={{ y: 96, opacity: [0.95, 1, 0.65, 0], scale: [0.95, 1, 0.85] }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5, ease: 'easeIn' }}
    />
  );
}

function ReagentDrop({ id, className, animate, colorClass }) {
  return (
    <motion.span
      key={id}
      className={`absolute h-3.5 w-2.5 rounded-full border ${colorClass} ${className}`}
      initial={{ y: 0, opacity: 0.95, scale: 0.95 }}
      animate={animate}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.55, ease: 'easeIn' }}
    />
  );
}

function GasBubble({ id }) {
  const drift = (id % 3) - 1;

  return (
    <motion.span
      key={id}
      className="absolute left-1/2 top-[12.2rem] h-4 w-4 rounded-full bg-orange-500/70 blur-[1px]"
      initial={{ x: drift * 6, y: 0, opacity: 0, scale: 0.6 }}
      animate={{ x: drift * 18, y: -108, opacity: [0, 0.82, 0.5, 0], scale: [0.6, 0.95, 1.08] }}
      exit={{ opacity: 0 }}
      transition={{ duration: 1.8, ease: 'easeOut' }}
    />
  );
}

function TubeTwoGas({ id }) {
  const drift = (id % 4) - 1.5;

  return (
    <motion.span
      key={id}
      className="absolute left-1/2 top-[17.5rem] h-5 w-5 rounded-full bg-amber-700/70 blur-[2px]"
      initial={{ x: drift * 8, y: 0, opacity: 0, scale: 0.55 }}
      animate={{ x: drift * 26, y: -110, opacity: [0, 0.7, 0.35, 0], scale: [0.55, 1, 1.15] }}
      exit={{ opacity: 0 }}
      transition={{ duration: 1.6, ease: 'easeOut' }}
    />
  );
}

function TubeThreeGas({ id }) {
  const drift = (id % 5) - 2;

  return (
    <motion.span
      key={id}
      className="absolute left-1/2 top-[15.6rem] h-6 w-5 rounded-full blur-[2px]"
      style={{
        background:
          'linear-gradient(to top, rgba(255,255,255,0.12) 0%, rgba(255,255,255,0.72) 42%, rgba(245,158,11,0.55) 72%, rgba(180,83,9,0.82) 100%)',
      }}
      initial={{ x: drift * 4, y: 0, opacity: 0, scale: 0.55 }}
      animate={{ x: drift * 22, y: -138, opacity: [0, 0.8, 0.95, 0.28, 0], scale: [0.55, 0.95, 1.14] }}
      exit={{ opacity: 0 }}
      transition={{ duration: 2.2, ease: 'easeOut' }}
    />
  );
}

function TubeFourGas({ id }) {
  const drift = (id % 5) - 2;

  return (
    <motion.span
      key={id}
      className="absolute left-1/2 top-[11.9rem] h-7 w-6 rounded-full blur-[2px]"
      style={{
        background:
          'linear-gradient(to top, rgba(255,255,255,0.1) 0%, rgba(251,191,36,0.45) 38%, rgba(249,115,22,0.72) 68%, rgba(153,27,27,0.88) 100%)',
      }}
      initial={{ x: drift * 5, y: 0, opacity: 0, scale: 0.5 }}
      animate={{ x: drift * 26, y: -126, opacity: [0, 0.92, 1, 0.52, 0], scale: [0.5, 1.02, 1.24] }}
      exit={{ opacity: 0 }}
      transition={{ duration: 2, ease: 'easeOut' }}
    />
  );
}

function ChemicalBottle({ label, liquidClass = 'bg-slate-100', compact = false }) {
  const bodyClass = compact ? 'h-[5.5rem] w-[3.3rem]' : 'h-[7rem] w-[4.5rem]';
  const neckClass = compact ? 'h-7 w-4' : 'h-9 w-5';
  const collarClass = compact ? 'h-3.5 w-[2.9rem]' : 'h-4 w-[3.8rem]';
  const capClass = compact ? 'h-4 w-8' : 'h-5 w-10';
  const wrapClass = compact ? 'h-[8rem] w-[4.25rem]' : 'h-[10rem] w-[5.75rem]';
  const labelClass = compact ? 'text-[0.62rem]' : 'text-sm';

  return (
    <div className={`relative ${wrapClass}`}>
      <div className={`absolute left-1/2 top-0 -translate-x-1/2 rounded-t-full rounded-b-md bg-orange-800 ${neckClass}`} />
      <div className={`absolute left-1/2 top-6 -translate-x-1/2 rounded-md border border-orange-900 bg-orange-600 shadow-[inset_0_-2px_0_rgba(120,53,15,0.28)] ${collarClass}`} />
      <div className={`absolute left-1/2 top-9 -translate-x-1/2 rounded-b-md bg-orange-700 ${capClass}`} />

      <div className={`absolute bottom-0 left-1/2 -translate-x-1/2 overflow-hidden rounded-b-[1.5rem] rounded-t-[1rem] border-2 border-slate-700/90 bg-white/90 shadow-[inset_0_0_8px_rgba(255,255,255,0.65)] ${bodyClass}`}>
        <div className={`absolute inset-x-[3px] bottom-[3px] rounded-b-[1.3rem] opacity-80 ${compact ? 'h-[46%]' : 'h-[48%]'} ${liquidClass}`} />
        <div className="absolute inset-x-[5px] top-[1.1rem] h-[2px] rounded-full bg-slate-700/70" />
        <div className="absolute inset-x-[5px] bottom-[0.55rem] h-[2px] rounded-full bg-slate-700/50" />
        <div className={`absolute left-1/2 top-1/2 w-[88%] -translate-x-1/2 -translate-y-1/2 text-center font-black tracking-tight text-slate-900 ${labelClass}`}>
          {label}
        </div>
      </div>
    </div>
  );
}

function BrokenBottle({ label, liquidClass = 'bg-slate-100' }) {
  return (
    <div className="relative h-[10rem] w-[5.75rem]">
      <ChemicalBottle label={label} liquidClass={liquidClass} />
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-[1.25rem] top-[4.3rem] h-8 w-[2px] rotate-[30deg] bg-amber-400" />
        <div className="absolute left-[2.15rem] top-[3.75rem] h-9 w-[2px] -rotate-[22deg] bg-amber-400" />
        <div className="absolute left-[3rem] top-[4.35rem] h-8 w-[2px] rotate-[18deg] bg-amber-400" />
        <div className="absolute left-[1.45rem] top-[5.55rem] h-7 w-[2px] -rotate-[40deg] bg-amber-400" />
        <div className="absolute left-[3.3rem] top-[5.2rem] h-7 w-[2px] rotate-[40deg] bg-amber-400" />
        <div className="absolute left-[2.65rem] top-[6.55rem] h-8 w-[2px] rotate-[10deg] bg-amber-400" />
      </div>
    </div>
  );
}

function SummaryTube({ title, variant }) {
  const isTilted = false;

  return (
    <div className="rounded-2xl border border-slate-200 bg-white/90 p-4 shadow-sm">
      <h3 className="text-center text-sm font-bold text-slate-800">{title}</h3>
      <div className="relative mt-4 h-[250px] overflow-hidden rounded-xl bg-gradient-to-b from-slate-50 to-slate-100/80">
        <div className="absolute inset-x-0 bottom-0 h-14 bg-gradient-to-b from-slate-300 to-slate-400" />

        <div className="absolute left-1/2 top-[1.8rem] -translate-x-1/2">
          <div
            className="relative h-[190px] w-14"
            style={{ transform: isTilted ? 'rotate(22deg)' : 'rotate(0deg)' }}
          >
            <div className="absolute left-1/2 top-0 h-3 w-10 -translate-x-1/2 rounded-full border border-slate-300 bg-gradient-to-b from-slate-100 to-slate-300" />
            <div className="absolute left-1/2 top-2 h-[176px] w-8 -translate-x-1/2 overflow-hidden rounded-b-[18px] rounded-t-sm border border-slate-300 bg-gradient-to-r from-slate-200/70 via-slate-50/40 to-slate-200/70 shadow-[inset_0_0_10px_rgba(255,255,255,0.55)]">
              <div className="absolute inset-y-2 left-1 w-1 rounded-full bg-white/60" />

              {variant === 1 && (
                <div className="absolute inset-x-0 bottom-0 h-[42%] rounded-b-[16px] border-t border-cyan-200/80 bg-gradient-to-b from-cyan-50/45 to-cyan-100/60" />
              )}

              {variant === 2 && (
                <>
                  <div className="absolute inset-x-0 bottom-0 h-[28%] rounded-b-[16px] border-t border-sky-800/45 bg-gradient-to-b from-sky-500/55 to-sky-700/92" />
                  <div className="absolute inset-x-0 bottom-[28%] h-[18%] border-t border-lime-300/90 bg-gradient-to-b from-lime-100/75 via-lime-200/80 to-emerald-200/85" />
                  <div className="absolute inset-x-[3px] bottom-[calc(28%+14%)] h-[8px] rounded-full border border-amber-900/50 bg-gradient-to-b from-amber-600/85 to-amber-900/80" />
                </>
              )}

              {variant === 3 && (
                <div className="absolute inset-x-0 bottom-0 h-[46%] rounded-b-[16px] border-t border-amber-500/60 bg-gradient-to-b from-yellow-200/80 via-amber-400/80 to-amber-700/88" />
              )}

              {variant === 4 && (
                <>
                  <div className="absolute inset-x-0 bottom-0 h-[26%] rounded-b-[16px] border-t border-cyan-200/80 bg-gradient-to-b from-cyan-50/55 to-cyan-100/75 opacity-45" />
                  <div className="absolute inset-x-0 bottom-0 h-[18%] rounded-b-[16px] border-t border-sky-800/45 bg-gradient-to-b from-sky-500/55 to-sky-700/92" />
                  <div className="absolute inset-0 bg-gradient-to-t from-orange-400/10 via-amber-300/0 to-red-400/0 opacity-100" />
                </>
              )}
            </div>
          </div>
        </div>

        {variant === 1 && (
          <>
            <span className="absolute left-[48%] top-[6.4rem] h-4 w-4 rounded-full bg-orange-500/70 blur-[1px]" />
            <span className="absolute left-[52%] top-[5.5rem] h-3.5 w-3.5 rounded-full bg-orange-600/70 blur-[1px]" />
            <span className="absolute left-[46%] top-[4.4rem] h-3 w-3 rounded-full bg-orange-700/70 blur-[1px]" />
          </>
        )}

        {variant === 3 && (
          <>
            <span className="absolute left-[48%] top-[5.8rem] h-5 w-4 rounded-full blur-[2px]" style={{ background: 'linear-gradient(to top, rgba(255,255,255,0.12) 0%, rgba(255,255,255,0.72) 42%, rgba(245,158,11,0.55) 72%, rgba(180,83,9,0.82) 100%)' }} />
            <span className="absolute left-[52%] top-[4.9rem] h-5 w-4 rounded-full blur-[2px]" style={{ background: 'linear-gradient(to top, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0.6) 42%, rgba(245,158,11,0.48) 72%, rgba(180,83,9,0.78) 100%)' }} />
          </>
        )}

        {variant === 4 && (
          <>
            <span className="absolute left-[50%] top-[4.7rem] h-6 w-5 rounded-full blur-[2px]" style={{ background: 'linear-gradient(to top, rgba(255,255,255,0.1) 0%, rgba(251,191,36,0.45) 38%, rgba(249,115,22,0.72) 68%, rgba(153,27,27,0.88) 100%)' }} />
            <span className="absolute left-[54%] top-[3.9rem] h-6 w-5 rounded-full blur-[2px]" style={{ background: 'linear-gradient(to top, rgba(255,255,255,0.1) 0%, rgba(251,191,36,0.45) 38%, rgba(249,115,22,0.72) 68%, rgba(153,27,27,0.88) 100%)' }} />
            <span className="absolute left-[47%] top-[3.2rem] h-6 w-5 rounded-full blur-[2px]" style={{ background: 'linear-gradient(to top, rgba(255,255,255,0.1) 0%, rgba(251,191,36,0.45) 38%, rgba(249,115,22,0.72) 68%, rgba(153,27,27,0.88) 100%)' }} />
          </>
        )}
      </div>
    </div>
  );
}

function Demo1Page() {
  const [currentTube, setCurrentTube] = useState(1);
  const [liquidLevel, setLiquidLevel] = useState(0);
  const [kmno4Level, setKmno4Level] = useState(0);
  const [isDropping, setIsDropping] = useState(false);
  const [dropIds, setDropIds] = useState([]);
  const [kmno4DropIds, setKmno4DropIds] = useState([]);
  const [acidDropIds, setAcidDropIds] = useState([]);
  const [gasIds, setGasIds] = useState([]);
  const [showQuestion, setShowQuestion] = useState(true);
  const [selectedCorrect, setSelectedCorrect] = useState([]);
  const [brokenBottles, setBrokenBottles] = useState([]);
  const [tubeTilted, setTubeTilted] = useState(false);
  const [kmno4Added, setKmno4Added] = useState(false);
  const [acidAdded, setAcidAdded] = useState(false);
  const [reactionStarted, setReactionStarted] = useState(false);
  const [pipetteFillLevel, setPipetteFillLevel] = useState(38);
  const [pipetteLiquidStyle, setPipetteLiquidStyle] = useState('bg-cyan-100');
  const [tubeTwoTilted, setTubeTwoTilted] = useState(false);
  const [tubeTwoPipetteFillLevel, setTubeTwoPipetteFillLevel] = useState(38);
  const [tubeTwoPipetteLiquidStyle, setTubeTwoPipetteLiquidStyle] = useState('bg-cyan-100');
  const [tubeTwoFeLevel, setTubeTwoFeLevel] = useState(0);
  const [tubeTwoAcidLevel, setTubeTwoAcidLevel] = useState(0);
  const [tubeTwoBrownRingOpacity, setTubeTwoBrownRingOpacity] = useState(0);
  const [tubeTwoMixing, setTubeTwoMixing] = useState(false);
  const [tubeTwoFeAdded, setTubeTwoFeAdded] = useState(false);
  const [tubeTwoAcidAdded, setTubeTwoAcidAdded] = useState(false);
  const [tubeTwoDecision, setTubeTwoDecision] = useState(null);
  const [tubeTwoSkipDecision, setTubeTwoSkipDecision] = useState(false);
  const [tubeTwoFeDropIds, setTubeTwoFeDropIds] = useState([]);
  const [tubeTwoAcidDropIds, setTubeTwoAcidDropIds] = useState([]);
  const [tubeTwoFailureGasIds, setTubeTwoFailureGasIds] = useState([]);
  const [tubeThreeKiAdded, setTubeThreeKiAdded] = useState(false);
  const [tubeThreeAcidAdded, setTubeThreeAcidAdded] = useState(false);
  const [tubeThreeTilted, setTubeThreeTilted] = useState(false);
  const [tubeThreeKiLevel, setTubeThreeKiLevel] = useState(0);
  const [tubeThreeAcidLevel, setTubeThreeAcidLevel] = useState(0);
  const [tubeThreePipetteFillLevel, setTubeThreePipetteFillLevel] = useState(38);
  const [tubeThreePipetteLiquidStyle, setTubeThreePipetteLiquidStyle] = useState('bg-cyan-100');
  const [tubeThreeKiDropIds, setTubeThreeKiDropIds] = useState([]);
  const [tubeThreeAcidDropIds, setTubeThreeAcidDropIds] = useState([]);
  const [tubeThreeIodineLevel, setTubeThreeIodineLevel] = useState(0);
  const [tubeThreeGasIds, setTubeThreeGasIds] = useState([]);
  const [tubeFourTilted, setTubeFourTilted] = useState(false);
  const [tubeFourAcidAdded, setTubeFourAcidAdded] = useState(false);
  const [tubeFourPipetteFillLevel, setTubeFourPipetteFillLevel] = useState(38);
  const [tubeFourPipetteLiquidStyle, setTubeFourPipetteLiquidStyle] = useState('bg-slate-50');
  const [tubeFourAcidLevel, setTubeFourAcidLevel] = useState(0);
  const [tubeFourHeatLevel, setTubeFourHeatLevel] = useState(0);
  const [tubeFourAcidDropIds, setTubeFourAcidDropIds] = useState([]);
  const [tubeFourGasIds, setTubeFourGasIds] = useState([]);
  const timersRef = useRef([]);
  const visibleLiquidLevel = Math.max(liquidLevel, kmno4Level);

  const clearTimers = () => {
    timersRef.current.forEach((timer) => clearTimeout(timer));
    timersRef.current = [];
  };

  useEffect(() => {
    return () => clearTimers();
  }, []);

  const setupTubeTwo = () => {
    clearTimers();
    setCurrentTube(2);
    setLiquidLevel(24);
    setKmno4Level(0);
    setIsDropping(false);
    setDropIds([]);
    setKmno4DropIds([]);
    setAcidDropIds([]);
    setGasIds([]);
    setShowQuestion(false);
    setSelectedCorrect([]);
    setBrokenBottles([]);
    setTubeTilted(false);
    setKmno4Added(false);
    setAcidAdded(false);
    setReactionStarted(false);
    setPipetteFillLevel(38);
    setPipetteLiquidStyle('bg-cyan-100');
    setTubeTwoTilted(false);
    setTubeTwoPipetteFillLevel(38);
    setTubeTwoPipetteLiquidStyle('bg-cyan-100');
    setTubeTwoFeLevel(0);
    setTubeTwoAcidLevel(0);
    setTubeTwoBrownRingOpacity(0);
    setTubeTwoMixing(false);
    setTubeTwoFeAdded(false);
    setTubeTwoAcidAdded(false);
    setTubeTwoDecision(null);
    setTubeTwoSkipDecision(false);
    setTubeTwoFeDropIds([]);
    setTubeTwoAcidDropIds([]);
    setTubeTwoFailureGasIds([]);
  };

  const setupTubeOne = () => {
    clearTimers();
    setCurrentTube(1);
    setLiquidLevel(0);
    setKmno4Level(0);
    setIsDropping(false);
    setDropIds([]);
    setKmno4DropIds([]);
    setAcidDropIds([]);
    setGasIds([]);
    setShowQuestion(true);
    setSelectedCorrect([]);
    setBrokenBottles([]);
    setTubeTilted(false);
    setKmno4Added(false);
    setAcidAdded(false);
    setReactionStarted(false);
    setPipetteFillLevel(38);
    setPipetteLiquidStyle('bg-cyan-100');
  };

  const setupTubeThree = () => {
    clearTimers();
    setCurrentTube(3);
    setTubeThreeKiAdded(false);
    setTubeThreeAcidAdded(false);
    setTubeThreeTilted(false);
    setTubeThreeKiLevel(0);
    setTubeThreeAcidLevel(0);
    setTubeThreePipetteFillLevel(38);
    setTubeThreePipetteLiquidStyle('bg-cyan-100');
    setTubeThreeKiDropIds([]);
    setTubeThreeAcidDropIds([]);
    setTubeThreeIodineLevel(0);
    setTubeThreeGasIds([]);
  };

  const setupTubeFour = () => {
    clearTimers();
    setCurrentTube(4);
    setTubeFourTilted(false);
    setTubeFourAcidAdded(false);
    setTubeFourPipetteFillLevel(38);
    setTubeFourPipetteLiquidStyle('bg-slate-50');
    setTubeFourAcidLevel(0);
    setTubeFourHeatLevel(0);
    setTubeFourAcidDropIds([]);
    setTubeFourGasIds([]);
  };

  const showAllTubesSummary = () => {
    clearTimers();
    setCurrentTube(5);
  };

  const runTubeTwoAcidSequence = (skipDecision = false) => {
    setTubeTwoTilted(true);
    setTubeTwoPipetteLiquidStyle('bg-slate-50');
    setTubeTwoPipetteFillLevel(34);
    setTubeTwoSkipDecision(skipDecision);

    for (let i = 0; i < 4; i += 1) {
      const acidTimer = setTimeout(() => {
        const id = Date.now() + i;
        setTubeTwoAcidDropIds((prev) => [...prev, id]);
        setTubeTwoAcidLevel((prev) => Math.min(prev + 0.28, 2.8));

        const ringTimer = setTimeout(() => {
          setTubeTwoBrownRingOpacity((prev) => Math.min(prev + 0.12, 0.98));
        }, 780);
        timersRef.current.push(ringTimer);

        const removeTimer = setTimeout(() => {
          setTubeTwoAcidDropIds((prev) => prev.filter((dropId) => dropId !== id));
        }, 1650);
        timersRef.current.push(removeTimer);
      }, i * 1480);
      timersRef.current.push(acidTimer);
    }

    const finishTimer = setTimeout(() => {
      setTubeTwoAcidAdded(true);
      if (skipDecision) {
        setTubeTwoDecision('steady');
      }
    }, 7600);
    timersRef.current.push(finishTimer);
  };

  const runTubeThreeAcidSequence = () => {
    setTubeThreeTilted(true);
    setTubeThreePipetteLiquidStyle('bg-slate-50');
    setTubeThreePipetteFillLevel(34);

    for (let i = 0; i < 4; i += 1) {
      const timer = setTimeout(() => {
        const id = Date.now() + i;
        setTubeThreeAcidDropIds((prev) => [...prev, id]);
        setTubeThreePipetteFillLevel(34 - (i + 1) * 5);
        setTubeThreeAcidLevel((prev) => Math.min(prev + 2.2, 10));
        setTubeThreeIodineLevel((prev) => Math.min(prev + 4.8, 19));

        const removeTimer = setTimeout(() => {
          setTubeThreeAcidDropIds((prev) => prev.filter((dropId) => dropId !== id));
        }, 1000);
        timersRef.current.push(removeTimer);
      }, i * 520);
      timersRef.current.push(timer);
    }

    for (let i = 0; i < 10; i += 1) {
      const gasTimer = setTimeout(() => {
        const id = Date.now() + 100 + i;
        setTubeThreeGasIds((prev) => [...prev, id]);

        const removeTimer = setTimeout(() => {
          setTubeThreeGasIds((prev) => prev.filter((gasId) => gasId !== id));
        }, 2100);
        timersRef.current.push(removeTimer);
      }, 120 + i * 250);
      timersRef.current.push(gasTimer);
    }

    const finishTimer = setTimeout(() => {
      setTubeThreeAcidAdded(true);
      setTubeThreePipetteFillLevel(14);
    }, 2400);
    timersRef.current.push(finishTimer);
  };

  const runTubeFourAcidSequence = () => {
    setTubeFourTilted(true);
    setTubeFourPipetteLiquidStyle('bg-slate-50');
    setTubeFourPipetteFillLevel(38);

    for (let i = 0; i < 5; i += 1) {
      const dropTimer = setTimeout(() => {
        const id = Date.now() + i;
        setTubeFourAcidDropIds((prev) => [...prev, id]);
        setTubeFourPipetteFillLevel(38 - (i + 1) * 5);
        setTubeFourAcidLevel((prev) => Math.min(prev + 3.6, 18));
        setTubeFourHeatLevel((prev) => Math.min(prev + 0.18, 0.9));

        const removeTimer = setTimeout(() => {
          setTubeFourAcidDropIds((prev) => prev.filter((dropId) => dropId !== id));
        }, 900);
        timersRef.current.push(removeTimer);
      }, i * 340);
      timersRef.current.push(dropTimer);
    }

    for (let i = 0; i < 34; i += 1) {
      const gasTimer = setTimeout(() => {
        const id = Date.now() + 100 + i;
        setTubeFourGasIds((prev) => [...prev, id]);

        const removeTimer = setTimeout(() => {
          setTubeFourGasIds((prev) => prev.filter((gasId) => gasId !== id));
        }, 1700);
        timersRef.current.push(removeTimer);
      }, 40 + i * 70);
      timersRef.current.push(gasTimer);
    }

    const finishTimer = setTimeout(() => {
      setTubeFourAcidAdded(true);
      setTubeFourPipetteFillLevel(12);
      setTubeFourHeatLevel(1);
    }, 2300);
    timersRef.current.push(finishTimer);
  };

  const replayTubeTwoReaction = () => {
    clearTimers();
    setCurrentTube(2);
    setTubeTwoTilted(false);
    setTubeTwoPipetteFillLevel(38);
    setTubeTwoPipetteLiquidStyle('bg-slate-50');
    setTubeTwoAcidLevel(0);
    setTubeTwoBrownRingOpacity(0);
    setTubeTwoAcidAdded(false);
    setTubeTwoDecision(null);
    setTubeTwoSkipDecision(true);
    setTubeTwoAcidDropIds([]);
    setTubeTwoFailureGasIds([]);
    setTubeTwoMixing(false);
    setTubeTwoFeAdded(true);
    setTubeTwoFeLevel(18);
    runTubeTwoAcidSequence(true);
  };

  const replayTubeThreeReaction = () => {
    clearTimers();
    setCurrentTube(3);
    setTubeThreeKiAdded(true);
    setTubeThreeTilted(false);
    setTubeThreeKiLevel(20);
    setTubeThreeAcidAdded(false);
    setTubeThreeAcidLevel(0);
    setTubeThreeIodineLevel(0);
    setTubeThreePipetteFillLevel(38);
    setTubeThreePipetteLiquidStyle('bg-slate-50');
    setTubeThreeAcidDropIds([]);
    setTubeThreeGasIds([]);
    runTubeThreeAcidSequence();
  };

  const replayTubeFourReaction = () => {
    clearTimers();
    setCurrentTube(4);
    setTubeFourTilted(false);
    setTubeFourAcidAdded(false);
    setTubeFourPipetteFillLevel(38);
    setTubeFourPipetteLiquidStyle('bg-slate-50');
    setTubeFourAcidLevel(0);
    setTubeFourHeatLevel(0);
    setTubeFourAcidDropIds([]);
    setTubeFourGasIds([]);
    runTubeFourAcidSequence();
  };

  const handleAddTubeFourAcid = () => {
    if (tubeFourAcidAdded) return;
    runTubeFourAcidSequence();
  };

  const handleTubeTwoDecision = (choice) => {
    setTubeTwoSkipDecision(false);
    setTubeTwoDecision(choice);

    if (choice !== 'shake') return;

    for (let i = 0; i < 7; i += 1) {
      const gasTimer = setTimeout(() => {
        const id = Date.now() + i;
        setTubeTwoFailureGasIds((prev) => [...prev, id]);
        setTubeTwoBrownRingOpacity((prev) => Math.max(prev - 0.16, 0));

        const removeTimer = setTimeout(() => {
          setTubeTwoFailureGasIds((prev) => prev.filter((gasId) => gasId !== id));
        }, 1700);
        timersRef.current.push(removeTimer);
      }, i * 240);
      timersRef.current.push(gasTimer);
    }
  };

  const handleAddFeSO4 = () => {
    if (tubeTwoFeAdded) return;
    setTubeTwoPipetteLiquidStyle('bg-emerald-200');
    setTubeTwoPipetteFillLevel(54);

    for (let i = 0; i < 4; i += 1) {
      const levelTimer = setTimeout(() => {
        const id = Date.now() + i;
        setTubeTwoFeDropIds((prev) => [...prev, id]);
        setTubeTwoPipetteFillLevel(54 - (i + 1) * 8);
        setTubeTwoFeLevel((prev) => Math.min(prev + 4, 18));

        const removeTimer = setTimeout(() => {
          setTubeTwoFeDropIds((prev) => prev.filter((dropId) => dropId !== id));
        }, 650);
        timersRef.current.push(removeTimer);
      }, i * 280);
      timersRef.current.push(levelTimer);
    }

    const mixTimer = setTimeout(() => {
      setTubeTwoMixing(true);
    }, 1180);
    timersRef.current.push(mixTimer);

    const finishTimer = setTimeout(() => {
      setTubeTwoFeAdded(true);
      setTubeTwoMixing(false);
      setTubeTwoPipetteFillLevel(24);
    }, 1680);
    timersRef.current.push(finishTimer);
  };

  const handleAddTubeTwoAcid = () => {
    if (!tubeTwoFeAdded || tubeTwoAcidAdded) return;
    runTubeTwoAcidSequence(false);
  };

  const handleAddTubeThreeKI = () => {
    if (tubeThreeKiAdded) return;
    setTubeThreePipetteLiquidStyle('bg-cyan-100');
    setTubeThreePipetteFillLevel(52);

    for (let i = 0; i < 4; i += 1) {
      const timer = setTimeout(() => {
        const id = Date.now() + i;
        setTubeThreeKiDropIds((prev) => [...prev, id]);
        setTubeThreePipetteFillLevel(52 - (i + 1) * 8);
        setTubeThreeKiLevel((prev) => Math.min(prev + 5, 20));

        const removeTimer = setTimeout(() => {
          setTubeThreeKiDropIds((prev) => prev.filter((dropId) => dropId !== id));
        }, 700);
        timersRef.current.push(removeTimer);
      }, i * 280);
      timersRef.current.push(timer);
    }

    const finishTimer = setTimeout(() => {
      setTubeThreeKiAdded(true);
      setTubeThreePipetteFillLevel(24);
    }, 1200);
    timersRef.current.push(finishTimer);
  };

  const handleAddTubeThreeAcid = () => {
    if (!tubeThreeKiAdded || tubeThreeAcidAdded) return;
    runTubeThreeAcidSequence();
  };

  if (currentTube === 2) {
    return (
      <main className="min-h-screen px-4 py-10 md:py-14">
        <section className="mx-auto w-full max-w-4xl rounded-3xl border border-slate-200/70 bg-white/85 p-6 md:p-10 shadow-xl backdrop-blur-sm">
          <div className="mb-5 flex flex-wrap items-center gap-3">
            <a
              href="/"
              className="inline-flex items-center rounded-lg border border-slate-300 px-3 py-1.5 text-sm font-semibold text-slate-700 hover:bg-slate-100"
            >
              Back
            </a>
            <button
              type="button"
              onClick={setupTubeOne}
              className="inline-flex items-center rounded-lg border border-slate-300 px-3 py-1.5 text-sm font-semibold text-slate-700 hover:bg-slate-100"
            >
              Ống nghiệm 1
            </button>
            <button
              type="button"
              onClick={setupTubeThree}
              className="inline-flex items-center rounded-lg border border-slate-300 px-3 py-1.5 text-sm font-semibold text-slate-700 hover:bg-slate-100"
            >
              Ống nghiệm 3
            </button>
            <button
              type="button"
              onClick={setupTubeFour}
              className="inline-flex items-center rounded-lg border border-slate-300 px-3 py-1.5 text-sm font-semibold text-slate-700 hover:bg-slate-100"
            >
              Ống nghiệm 4
            </button>
            <span className="rounded-full bg-slate-100 px-3 py-1 text-sm font-semibold text-slate-600">Ống nghiệm 2</span>
          </div>

          <header className="text-center mb-8">
            <h1 className="text-2xl md:text-3xl font-bold text-slate-800">Ống thứ hai</h1>
            <p className="mt-2 text-sm md:text-base text-slate-600">
              Giao diện mở đầu cho ống nghiệm thứ hai. Ống nghiệm đã có sẵn dung dịch KNO₂ để tiếp tục xây dựng bước thí nghiệm kế tiếp.
            </p>
          </header>

          <div className="relative mx-auto h-[470px] w-[88%] max-w-[40rem] rounded-2xl border border-slate-200 bg-gradient-to-b from-slate-50 to-slate-100/70 overflow-hidden">
            <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-b from-slate-300 to-slate-400" />

            <motion.div
              className="absolute left-1/2 top-[-2.35rem] -translate-x-1/2"
              animate={{ x: tubeTwoTilted ? '4.1rem' : '-0.05rem', y: tubeTwoTilted ? '3.15rem' : 0 }}
              transition={{ duration: 0.45, ease: 'easeOut' }}
            >
              <motion.div
                className="relative h-[126px] w-[76px]"
                animate={{ rotate: tubeTwoTilted ? 34 : 30 }}
                transition={{ duration: 0.45, ease: 'easeOut' }}
              >
                <div style={{ width: '1.7rem' }} className="absolute left-1/2 top-0 h-11 -translate-x-1/2 rounded-[20px] bg-slate-700 shadow-[inset_0_-4px_0_rgba(0,0,0,0.18)]" />
                <div style={{ width: '1.5rem' }} className="absolute left-1/2 top-8 h-6 -translate-x-1/2 rounded-[14px] bg-slate-700" />
                <div className="absolute left-1/2 top-[2.7rem] h-[70px] w-[16px] -translate-x-1/2 rounded-b-[14px] rounded-t-[8px] border-2 border-slate-700 bg-white overflow-hidden">
                  <div className="absolute left-[3px] top-[4px] bottom-[18px] w-[2px] rounded-full bg-slate-200/90" />
                  <motion.div
                    className={`absolute inset-x-[1px] bottom-[1px] rounded-b-[12px] ${tubeTwoPipetteLiquidStyle}`}
                    animate={{ height: `${tubeTwoPipetteFillLevel}px` }}
                    transition={{ duration: 0.26, ease: 'easeOut' }}
                  />
                  <motion.div
                    className={`absolute inset-x-[2px] h-[2px] rounded-full ${
                      tubeTwoPipetteLiquidStyle === 'bg-emerald-200' ? 'bg-emerald-100' : 'bg-cyan-200/90'
                    }`}
                    animate={{ bottom: `${Math.max(tubeTwoPipetteFillLevel - 1, 1)}px` }}
                    transition={{ duration: 0.26, ease: 'easeOut' }}
                  />
                </div>
                <div className="absolute left-1/2 top-[6.95rem] h-[18px] w-[12px] -translate-x-1/2">
                  <div className="absolute left-0 top-0 h-full w-[2px] rounded-full bg-slate-700" />
                  <div className="absolute right-0 top-0 h-full w-[2px] rounded-full bg-slate-700" />
                </div>
              </motion.div>
            </motion.div>

            <div className="absolute left-1/2 top-[8.1rem] -translate-x-1/2">
              <motion.div
                className="relative w-16 h-[240px]"
                animate={{
                  rotate: tubeTwoDecision === 'shake' ? [24, 18, 28, 16, 24] : tubeTwoTilted ? 24 : 0,
                  x:
                    tubeTwoDecision === 'shake'
                      ? [10, 16, 6, 15, 10]
                      : tubeTwoTilted
                        ? 10
                        : tubeTwoMixing
                          ? [0, -3, 3, -2, 2, 0]
                          : 0,
                  y: tubeTwoTilted ? 0 : tubeTwoMixing ? [0, -2, 1, -1, 2, 0] : 0,
                }}
                transition={{ duration: 0.45, ease: 'easeOut' }}
              >
                <div className="absolute left-1/2 top-0 -translate-x-1/2 w-12 h-3 rounded-full border border-slate-300 bg-gradient-to-b from-slate-100 to-slate-300" />
                <div className="absolute left-1/2 top-2 -translate-x-1/2 w-10 h-[225px] rounded-b-[20px] rounded-t-sm border border-slate-300 bg-gradient-to-r from-slate-200/70 via-slate-50/40 to-slate-200/70 overflow-hidden shadow-[inset_0_0_10px_rgba(255,255,255,0.55)]">
                  <div className="absolute inset-y-2 left-1.5 w-1.5 rounded-full bg-white/60" />
                  <motion.div
                    className={`absolute inset-x-0 bottom-0 rounded-b-[18px] border-t ${
                      tubeTwoFeLevel > 0
                        ? 'border-lime-300/90 bg-gradient-to-b from-cyan-50/45 via-lime-100/70 to-emerald-200/80'
                        : 'border-cyan-200/80 bg-gradient-to-b from-cyan-50/55 to-sky-100/75'
                    }`}
                    animate={{
                      height: `${tubeTwoAcidAdded ? 24 : 24 + tubeTwoFeLevel}%`,
                      opacity: tubeTwoFeLevel > 0 ? (tubeTwoAcidAdded ? 0.18 : tubeTwoDecision === 'shake' ? 0.48 : 0.82) : 0.72,
                    }}
                    transition={{ duration: 0.35, ease: 'easeOut' }}
                  />
                  <motion.div
                    className="absolute inset-x-0 bottom-[24%] border-t border-lime-300/90 bg-gradient-to-b from-lime-100/75 via-lime-200/80 to-emerald-200/85"
                    animate={{ height: `${tubeTwoAcidAdded ? tubeTwoFeLevel : 0}%`, opacity: tubeTwoAcidAdded ? 0.9 : 0 }}
                    transition={{ duration: 0.28, ease: 'easeOut' }}
                  />

                  <motion.div
                    className="absolute inset-x-0 bottom-0 border-t border-sky-800/50 bg-gradient-to-b from-sky-500/55 to-sky-700/90"
                    animate={{ height: `${24 + tubeTwoAcidLevel}%`, opacity: tubeTwoAcidLevel > 0 ? (tubeTwoDecision === 'shake' ? 0.72 : 0.88) : 0 }}
                    transition={{ duration: 1.2, ease: 'easeInOut' }}
                  />

                  <motion.div
                    className="absolute left-[4px] right-[4px] rounded-full border border-amber-900/50 bg-gradient-to-b from-amber-600/85 to-amber-900/80"
                    animate={{
                      bottom: `${24 + tubeTwoAcidLevel - 1.1}%`,
                      height: '9px',
                      opacity: tubeTwoBrownRingOpacity,
                    }}
                    transition={{ duration: 0.35, ease: 'easeOut' }}
                  />

                  <motion.div
                    className="absolute inset-x-[3px] bottom-[10%] rounded-[14px] bg-white/50 blur-[3px]"
                    animate={{
                      height: tubeTwoDecision === 'shake' ? '52%' : '0%',
                      opacity: tubeTwoDecision === 'shake' ? 0.55 : 0,
                    }}
                    transition={{ duration: 0.5, ease: 'easeOut' }}
                  />
                </div>
              </motion.div>
            </div>

            {!tubeTwoFeAdded && (
              <div className="absolute bottom-14 left-1/2 -translate-x-1/2 rounded-full bg-white/90 px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm">
                KNO₂ đã có sẵn trong ống nghiệm
              </div>
            )}

            <AnimatePresence>
              {tubeTwoFeDropIds.map((id) => (
                <ReagentDrop
                  key={id}
                  id={id}
                  className="left-[calc(50%+0.35rem)] top-[6.55rem] -translate-x-1/2"
                  colorClass="border-emerald-200 bg-emerald-200"
                  animate={{ y: 106, opacity: [0.95, 1, 0.7, 0], scale: [0.95, 1, 0.88] }}
                />
              ))}
            </AnimatePresence>

            <AnimatePresence>
              {tubeTwoAcidDropIds.map((id) => (
                <ReagentDrop
                  key={id}
                  id={id}
                  className="left-[calc(50%+4.15rem)] top-[7.3rem]"
                  colorClass="border-slate-200 bg-white"
                  animate={{ x: -86, y: 188, opacity: [0.95, 1, 0.82, 0], scale: [0.9, 1, 0.88] }}
                />
              ))}
            </AnimatePresence>

            <AnimatePresence>
              {tubeTwoFailureGasIds.map((id) => (
                <TubeTwoGas key={id} id={id} />
              ))}
            </AnimatePresence>

          </div>

          {!tubeTwoAcidAdded && !tubeTwoSkipDecision && (
            <section className="mt-6 rounded-2xl border border-slate-200 bg-white/85 p-5 md:p-6">
              <div className="text-center">
                <h2 className="text-xl font-bold text-slate-800">Thao Tác Ống Nghiệm 2</h2>
                <p className="mt-2 text-sm text-slate-600">
                  Dùng pipet nhỏ giọt thêm dung dịch FeSO₄ màu xanh lục nhạt, sau đó nghiêng ống nghiệm và nhỏ vài giọt H₂SO₄ đặc chảy chậm theo thành ống.
                </p>
              </div>

              <div className="mt-5 flex flex-wrap justify-center gap-3">
                <button
                  type="button"
                  onClick={handleAddFeSO4}
                  disabled={tubeTwoFeAdded}
                  className="rounded-xl bg-emerald-600 px-5 py-2.5 font-semibold text-white transition-colors hover:bg-emerald-700 disabled:bg-slate-400"
                >
                  {tubeTwoFeAdded ? 'Đã nhỏ FeSO₄' : 'Nhỏ FeSO₄'}
                </button>
                <button
                  type="button"
                  onClick={handleAddTubeTwoAcid}
                  disabled={!tubeTwoFeAdded || tubeTwoAcidAdded}
                  className="rounded-xl bg-amber-600 px-5 py-2.5 font-semibold text-white transition-colors hover:bg-amber-700 disabled:bg-slate-400"
                >
                  {tubeTwoAcidAdded ? 'Đã nhỏ H₂SO₄ đặc' : 'Nghiêng ống và nhỏ H₂SO₄ đặc'}
                </button>
              </div>

              <div className="mt-4 text-center text-sm font-semibold text-slate-700">
                {!tubeTwoFeAdded && !tubeTwoMixing && 'Bước 1: Thêm FeSO₄ màu xanh lục nhạt vào ống nghiệm đã có KNO₂.'}
                {tubeTwoMixing && 'FeSO₄ đang hòa tan, dung dịch chuyển dần sang xanh lục nhạt.'}
                {tubeTwoFeAdded && !tubeTwoAcidAdded && 'Bước 2: Nghiêng ống nghiệm và nhỏ rất chậm H₂SO₄ đặc dọc theo thành ống để giữ lớp xanh lục nhạt ở trên, lớp axit đậm ở dưới và tạo vòng nâu ở mặt phân cách.'}
              </div>
            </section>
          )}

          {tubeTwoAcidAdded && (
            <section className="mt-6 rounded-2xl border border-slate-200 bg-white/85 p-5 md:p-6">
              <div className="text-center">
                <h2 className="text-xl font-bold text-slate-800">Tiếp Theo</h2>
                <p className="mt-2 text-sm text-slate-600">
                  {tubeTwoSkipDecision
                    ? 'Hiện tượng vòng nâu đang được phát lại.'
                    : 'Sau khi tạo được vòng nâu, bạn chọn thao tác nào với ống nghiệm?'}
                </p>
              </div>

              {tubeTwoDecision === null && !tubeTwoSkipDecision && (
                <div className="mt-5 flex flex-wrap justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => handleTubeTwoDecision('shake')}
                    className="rounded-xl bg-rose-600 px-5 py-2.5 font-semibold text-white transition-colors hover:bg-rose-700"
                  >
                    Lắc
                  </button>
                  <button
                    type="button"
                    onClick={() => handleTubeTwoDecision('steady')}
                    className="rounded-xl bg-emerald-600 px-5 py-2.5 font-semibold text-white transition-colors hover:bg-emerald-700"
                  >
                    Không lắc
                  </button>
                </div>
              )}

              {tubeTwoDecision === 'shake' && !tubeTwoSkipDecision && (
                <div className="mt-5 text-center">
                  <p className="text-sm font-semibold text-rose-600">
                    Dung dịch bị nóng lên, màu nâu tan mất hoặc vẩn đục, khí thoát ra gây khó quan sát và thí nghiệm thất bại.
                  </p>
                  <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
                    <button
                      type="button"
                      onClick={setupTubeTwo}
                      className="rounded-xl bg-slate-700 px-5 py-2.5 font-semibold text-white transition-colors hover:bg-slate-800"
                    >
                      Làm lại
                    </button>
                  </div>
                </div>
              )}

              {tubeTwoDecision === 'steady' && (
                <div className="mt-5 text-center">
                  <p className="text-sm font-semibold text-emerald-600">
                    Giữ yên ống nghiệm giúp vòng nâu rõ hơn và quan sát thí nghiệm chính xác.
                  </p>
                  <div className="mt-4 space-y-3 text-sm text-slate-700">
                    <p className="font-semibold text-slate-800">Phản ứng oxi hóa - khử, tạo khí NO</p>
                    <p className="font-semibold">
                      2KNO₂ + 2FeSO₄ + 2H₂SO₄ → Fe₂(SO₄)₃ + K₂SO₄ + 2NO↑ + 2H₂O
                    </p>
                    <p className="font-semibold text-slate-800">Phản ứng tạo phức, tạo vòng màu nâu</p>
                    <p className="font-semibold">FeSO₄ + NO → [Fe(NO)]SO₄</p>
                  </div>
                  <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
                    <button
                      type="button"
                      onClick={replayTubeTwoReaction}
                      className="rounded-xl bg-cyan-600 px-5 py-2.5 font-semibold text-white transition-colors hover:bg-cyan-700"
                    >
                      Phát lại phản ứng
                    </button>
                    <button
                      type="button"
                      onClick={setupTubeThree}
                      className="rounded-xl bg-cyan-600 px-5 py-2.5 font-semibold text-white transition-colors hover:bg-cyan-700"
                    >
                      Tới ống nghiệm 3
                    </button>
                  </div>
                </div>
              )}
            </section>
          )}
        </section>
      </main>
    );
  }

  if (currentTube === 3) {
    return (
      <main className="min-h-screen px-4 py-10 md:py-14">
        <section className="mx-auto w-full max-w-4xl rounded-3xl border border-slate-200/70 bg-white/85 p-6 md:p-10 shadow-xl backdrop-blur-sm">
          <div className="mb-5 flex flex-wrap items-center gap-3">
            <a
              href="/"
              className="inline-flex items-center rounded-lg border border-slate-300 px-3 py-1.5 text-sm font-semibold text-slate-700 hover:bg-slate-100"
            >
              Back
            </a>
            <button
              type="button"
              onClick={setupTubeOne}
              className="inline-flex items-center rounded-lg border border-slate-300 px-3 py-1.5 text-sm font-semibold text-slate-700 hover:bg-slate-100"
            >
              Ống nghiệm 1
            </button>
            <button
              type="button"
              onClick={setupTubeTwo}
              className="inline-flex items-center rounded-lg border border-slate-300 px-3 py-1.5 text-sm font-semibold text-slate-700 hover:bg-slate-100"
            >
              Ống nghiệm 2
            </button>
            <button
              type="button"
              onClick={setupTubeFour}
              className="inline-flex items-center rounded-lg border border-slate-300 px-3 py-1.5 text-sm font-semibold text-slate-700 hover:bg-slate-100"
            >
              Ống nghiệm 4
            </button>
            <span className="rounded-full bg-slate-100 px-3 py-1 text-sm font-semibold text-slate-600">Ống nghiệm 3</span>
          </div>

          <header className="text-center mb-8">
            <h1 className="text-2xl md:text-3xl font-bold text-slate-800">Ống thứ ba</h1>
            <p className="mt-2 text-sm md:text-base text-slate-600">
              Ống thứ ba đã có sẵn dung dịch KNO₂, dùng pipet nhỏ KI rồi tiếp tục nhỏ H₂SO₄ loãng vào ống nghiệm.
            </p>
          </header>

          <div className="relative mx-auto h-[470px] w-[88%] max-w-[40rem] rounded-2xl border border-slate-200 bg-gradient-to-b from-slate-50 to-slate-100/70 overflow-hidden">
            <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-b from-slate-300 to-slate-400" />

            <motion.div
              className="absolute left-1/2 top-[-1.8rem] -translate-x-1/2"
              animate={{ x: tubeThreeTilted ? '2.8rem' : '-0.05rem', y: tubeThreeTilted ? '2.35rem' : 0 }}
              transition={{ duration: 0.45, ease: 'easeOut' }}
            >
              <motion.div
                className="relative h-[126px] w-[76px]"
                animate={{ rotate: tubeThreeTilted ? 28 : 30 }}
                transition={{ duration: 0.45, ease: 'easeOut' }}
              >
                <div style={{ width: '1.7rem' }} className="absolute left-1/2 top-0 h-11 -translate-x-1/2 rounded-[20px] bg-slate-700 shadow-[inset_0_-4px_0_rgba(0,0,0,0.18)]" />
                <div style={{ width: '1.5rem' }} className="absolute left-1/2 top-8 h-6 -translate-x-1/2 rounded-[14px] bg-slate-700" />
                <div className="absolute left-1/2 top-[2.7rem] h-[70px] w-[16px] -translate-x-1/2 rounded-b-[14px] rounded-t-[8px] border-2 border-slate-700 bg-white overflow-hidden">
                  <div className="absolute left-[3px] top-[4px] bottom-[18px] w-[2px] rounded-full bg-slate-200/90" />
                  <motion.div
                    className={`absolute inset-x-[1px] bottom-[1px] rounded-b-[12px] ${tubeThreePipetteLiquidStyle}`}
                    animate={{ height: `${tubeThreePipetteFillLevel}px` }}
                    transition={{ duration: 0.26, ease: 'easeOut' }}
                  />
                </div>
                <div className="absolute left-1/2 top-[6.95rem] h-[18px] w-[12px] -translate-x-1/2">
                  <div className="absolute left-0 top-0 h-full w-[2px] rounded-full bg-slate-700" />
                  <div className="absolute right-0 top-0 h-full w-[2px] rounded-full bg-slate-700" />
                </div>
              </motion.div>
            </motion.div>

            <div className="absolute left-1/2 top-[7rem] -translate-x-1/2">
              <motion.div
                className="relative w-16 h-[240px]"
                animate={{ rotate: tubeThreeTilted ? 18 : 0, x: tubeThreeTilted ? 8 : 0, y: tubeThreeTilted ? 4 : 0 }}
                transition={{ duration: 0.45, ease: 'easeOut' }}
              >
                <div className="absolute left-1/2 top-0 -translate-x-1/2 w-12 h-3 rounded-full border border-slate-300 bg-gradient-to-b from-slate-100 to-slate-300" />
                <div className="absolute left-1/2 top-2 -translate-x-1/2 w-10 h-[225px] rounded-b-[20px] rounded-t-sm border border-slate-300 bg-gradient-to-r from-slate-200/70 via-slate-50/40 to-slate-200/70 overflow-hidden shadow-[inset_0_0_10px_rgba(255,255,255,0.55)]">
                  <div className="absolute inset-y-2 left-1.5 w-1.5 rounded-full bg-white/60" />
                  <motion.div
                    className="absolute inset-x-0 bottom-0 rounded-b-[18px] border-t border-cyan-200/80 bg-gradient-to-b from-cyan-50/45 to-cyan-100/65"
                    animate={{
                      height: `${24 + tubeThreeKiLevel + tubeThreeAcidLevel}%`,
                      opacity: tubeThreeIodineLevel > 0 ? 0.26 : 0.72,
                    }}
                    transition={{ duration: 0.35, ease: 'easeOut' }}
                  />
                  <motion.div
                    className="absolute inset-x-0 bottom-0 rounded-b-[18px] border-t border-cyan-200/80 bg-gradient-to-b from-cyan-50/55 to-cyan-100/75"
                    animate={{
                      height: `${tubeThreeKiLevel}%`,
                      opacity: tubeThreeKiLevel > 0 ? (tubeThreeIodineLevel > 0 ? 0.1 : 0.72) : 0,
                    }}
                    transition={{ duration: 0.3, ease: 'easeOut' }}
                  />
                  <motion.div
                    className="absolute inset-x-0 bottom-0 rounded-b-[18px] border-t border-amber-500/60 bg-gradient-to-b from-yellow-200/75 via-amber-400/72 to-amber-700/82"
                    animate={{
                      height: `${24 + tubeThreeKiLevel + tubeThreeAcidLevel}%`,
                      opacity: tubeThreeIodineLevel > 0 ? Math.min(0.4 + tubeThreeIodineLevel / 16, 0.94) : 0,
                    }}
                    transition={{ duration: 0.42, ease: 'easeOut' }}
                  />
                </div>
              </motion.div>
            </div>

            <AnimatePresence>
              {tubeThreeKiDropIds.map((id) => (
                <ReagentDrop
                  key={id}
                  id={id}
                  className="left-[calc(50%+0.35rem)] top-[6.35rem] -translate-x-1/2"
                  colorClass="border-cyan-200 bg-cyan-100"
                  animate={{ y: 108, opacity: [0.95, 1, 0.7, 0], scale: [0.95, 1, 0.88] }}
                />
              ))}
            </AnimatePresence>

            <AnimatePresence>
              {tubeThreeAcidDropIds.map((id) => (
                <ReagentDrop
                  key={id}
                  id={id}
                  className="left-[calc(50%+3.4rem)] top-[7.3rem]"
                  colorClass="border-slate-200 bg-white"
                  animate={{ x: -70, y: 165, opacity: [0.95, 1, 0.78, 0], scale: [0.9, 1, 0.88] }}
                />
              ))}
            </AnimatePresence>

            <AnimatePresence>
              {tubeThreeGasIds.map((id) => (
                <TubeThreeGas key={id} id={id} />
              ))}
            </AnimatePresence>

            {!tubeThreeKiAdded && (
              <div className="absolute bottom-14 left-1/2 -translate-x-1/2 rounded-full bg-white/90 px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm">
                KNO₂ đã có sẵn trong ống nghiệm
              </div>
            )}
          </div>

          {!tubeThreeAcidAdded && (
            <section className="mt-6 rounded-2xl border border-slate-200 bg-white/85 p-5 md:p-6">
              <div className="text-center">
                <h2 className="text-xl font-bold text-slate-800">Thao Tác Ống Nghiệm 3</h2>
                <p className="mt-2 text-sm text-slate-600">
                  Thêm KI trước, rồi nghiêng ống và nhỏ H₂SO₄ loãng vào ống nghiệm.
                </p>
              </div>
              <div className="mt-5 flex flex-wrap justify-center gap-3">
                <button
                  type="button"
                  onClick={handleAddTubeThreeKI}
                  disabled={tubeThreeKiAdded}
                  className="rounded-xl bg-amber-600 px-5 py-2.5 font-semibold text-white transition-colors hover:bg-amber-700 disabled:bg-slate-400"
                >
                  {tubeThreeKiAdded ? 'Đã nhỏ KI' : 'Nhỏ KI'}
                </button>
                <button
                  type="button"
                  onClick={handleAddTubeThreeAcid}
                  disabled={!tubeThreeKiAdded || tubeThreeAcidAdded}
                  className="rounded-xl bg-cyan-600 px-5 py-2.5 font-semibold text-white transition-colors hover:bg-cyan-700 disabled:bg-slate-400"
                >
                  {tubeThreeAcidAdded ? 'Đã nhỏ H₂SO₄ loãng' : 'Nhỏ H₂SO₄ loãng'}
                </button>
              </div>
              <div className="mt-4 text-center text-sm font-semibold text-slate-700">
                {!tubeThreeKiAdded && 'Bước 1: Nhỏ KI vào ống nghiệm.'}
                {tubeThreeKiAdded && !tubeThreeAcidAdded && 'Bước 2: Nghiêng ống nghiệm và nhỏ H₂SO₄ loãng.'}
              </div>
            </section>
          )}

          {tubeThreeAcidAdded && (
            <section className="mt-6 rounded-2xl border border-slate-200 bg-white/85 p-5 md:p-6 text-center">
              <h2 className="text-xl font-bold text-slate-800">Kết Quả Ống Nghiệm 3</h2>
              <p className="mt-2 text-sm font-semibold text-amber-700">
                Dung dịch chuyển vàng nâu đậm của I₂, khí không màu sinh ra từ lòng dung dịch và lên gần miệng ống thì ngả nâu đỏ nhạt.
              </p>
              <p className="mt-3 text-sm md:text-base font-semibold text-slate-700">
                2KNO₂ + 2KI + 2H₂SO₄ → I₂ + 2NO↑ + 2K₂SO₄ + 2H₂O
              </p>
              <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={replayTubeThreeReaction}
                  className="rounded-xl bg-cyan-600 px-5 py-2.5 font-semibold text-white transition-colors hover:bg-cyan-700"
                >
                  Phát lại phản ứng
                </button>
                <button
                  type="button"
                  onClick={setupTubeFour}
                  className="rounded-xl bg-cyan-600 px-5 py-2.5 font-semibold text-white transition-colors hover:bg-cyan-700"
                >
                  Ống nghiệm 4
                </button>
              </div>
            </section>
          )}
        </section>
      </main>
    );
  }

  if (currentTube === 4) {
    return (
      <main className="min-h-screen px-4 py-10 md:py-14">
        <section className="mx-auto w-full max-w-4xl rounded-3xl border border-slate-200/70 bg-white/85 p-6 md:p-10 shadow-xl backdrop-blur-sm">
          <div className="mb-5 flex flex-wrap items-center gap-3">
            <a
              href="/"
              className="inline-flex items-center rounded-lg border border-slate-300 px-3 py-1.5 text-sm font-semibold text-slate-700 hover:bg-slate-100"
            >
              Back
            </a>
            <button
              type="button"
              onClick={setupTubeOne}
              className="inline-flex items-center rounded-lg border border-slate-300 px-3 py-1.5 text-sm font-semibold text-slate-700 hover:bg-slate-100"
            >
              Ống nghiệm 1
            </button>
            <button
              type="button"
              onClick={setupTubeTwo}
              className="inline-flex items-center rounded-lg border border-slate-300 px-3 py-1.5 text-sm font-semibold text-slate-700 hover:bg-slate-100"
            >
              Ống nghiệm 2
            </button>
            <button
              type="button"
              onClick={setupTubeThree}
              className="inline-flex items-center rounded-lg border border-slate-300 px-3 py-1.5 text-sm font-semibold text-slate-700 hover:bg-slate-100"
            >
              Ống nghiệm 3
            </button>
            <span className="rounded-full bg-slate-100 px-3 py-1 text-sm font-semibold text-slate-600">Ống nghiệm 4</span>
          </div>

          <header className="text-center">
            <h1 className="text-2xl md:text-3xl font-bold text-slate-800">Ống thứ tư</h1>
            <p className="mt-3 text-sm md:text-base text-slate-600">
              Ống nghiệm 4 đã có sẵn dung dịch KNO₂ để tiếp tục thao tác ở bước thí nghiệm kế tiếp.
            </p>
          </header>

          <div className="relative mx-auto mt-8 h-[470px] w-[88%] max-w-[40rem] rounded-2xl border border-slate-200 bg-gradient-to-b from-slate-50 to-slate-100/70 overflow-hidden">
            <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-b from-slate-300 to-slate-400" />

            <motion.div
              className="absolute left-1/2 top-[-1.8rem] -translate-x-1/2"
              animate={{ x: tubeFourTilted ? '3.2rem' : '-0.05rem', y: tubeFourTilted ? '2.45rem' : 0 }}
              transition={{ duration: 0.45, ease: 'easeOut' }}
            >
              <motion.div
                className="relative h-[126px] w-[76px]"
                animate={{ rotate: tubeFourTilted ? 29 : 30 }}
                transition={{ duration: 0.45, ease: 'easeOut' }}
              >
                <div style={{ width: '1.7rem' }} className="absolute left-1/2 top-0 h-11 -translate-x-1/2 rounded-[20px] bg-slate-700 shadow-[inset_0_-4px_0_rgba(0,0,0,0.18)]" />
                <div style={{ width: '1.5rem' }} className="absolute left-1/2 top-8 h-6 -translate-x-1/2 rounded-[14px] bg-slate-700" />
                <div className="absolute left-1/2 top-[2.7rem] h-[70px] w-[16px] -translate-x-1/2 rounded-b-[14px] rounded-t-[8px] border-2 border-slate-700 bg-white overflow-hidden">
                  <div className="absolute left-[3px] top-[4px] bottom-[18px] w-[2px] rounded-full bg-slate-200/90" />
                  <motion.div
                    className={`absolute inset-x-[1px] bottom-[1px] rounded-b-[12px] ${tubeFourPipetteLiquidStyle}`}
                    animate={{ height: `${tubeFourPipetteFillLevel}px` }}
                    transition={{ duration: 0.26, ease: 'easeOut' }}
                  />
                </div>
                <div className="absolute left-1/2 top-[6.95rem] h-[18px] w-[12px] -translate-x-1/2">
                  <div className="absolute left-0 top-0 h-full w-[2px] rounded-full bg-slate-700" />
                  <div className="absolute right-0 top-0 h-full w-[2px] rounded-full bg-slate-700" />
                </div>
              </motion.div>
            </motion.div>

            <div className="absolute left-1/2 top-[7rem] -translate-x-1/2">
              <motion.div
                className="relative w-16 h-[240px]"
                animate={{
                  rotate: tubeFourTilted ? 22 : 0,
                  x: tubeFourTilted ? 10 : 0,
                  y: tubeFourTilted ? 4 : 0,
                }}
                transition={{ duration: 0.45, ease: 'easeOut' }}
              >
                <div className="absolute left-1/2 top-0 -translate-x-1/2 w-12 h-3 rounded-full border border-slate-300 bg-gradient-to-b from-slate-100 to-slate-300" />
                <div className="absolute left-1/2 top-2 -translate-x-1/2 w-10 h-[225px] rounded-b-[20px] rounded-t-sm border border-slate-300 bg-gradient-to-r from-slate-200/70 via-slate-50/40 to-slate-200/70 overflow-hidden shadow-[inset_0_0_10px_rgba(255,255,255,0.55)]">
                  <div className="absolute inset-y-2 left-1.5 w-1.5 rounded-full bg-white/60" />
                  <motion.div
                    className="absolute inset-x-0 bottom-0 rounded-b-[18px] border-t border-cyan-200/80 bg-gradient-to-b from-cyan-50/55 to-cyan-100/75"
                    animate={{ height: '24%', opacity: tubeFourAcidAdded ? 0.42 : 0.82 }}
                    transition={{ duration: 0.4, ease: 'easeOut' }}
                  />
                  <motion.div
                    className="absolute inset-x-0 bottom-0 rounded-b-[18px] border-t border-sky-800/45 bg-gradient-to-b from-sky-500/55 to-sky-700/92"
                    animate={{ height: `${tubeFourAcidLevel}%`, opacity: tubeFourAcidLevel > 0 ? 0.9 : 0 }}
                    transition={{ duration: 0.6, ease: 'easeOut' }}
                  />
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-t from-orange-400/10 via-amber-300/0 to-red-400/0"
                    animate={{ opacity: tubeFourHeatLevel }}
                    transition={{ duration: 0.35, ease: 'easeOut' }}
                  />
                </div>
              </motion.div>
            </div>

            {!tubeFourAcidAdded && (
              <div className="absolute bottom-14 left-1/2 -translate-x-1/2 rounded-full bg-white/90 px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm">
                KNO₂ đã có sẵn trong ống nghiệm
              </div>
            )}

            <AnimatePresence>
              {tubeFourAcidDropIds.map((id) => (
                <ReagentDrop
                  key={id}
                  id={id}
                  className="left-[calc(50%+3.8rem)] top-[7.15rem]"
                  colorClass="border-slate-200 bg-white"
                  animate={{ x: -76, y: 178, opacity: [0.95, 1, 0.84, 0], scale: [0.9, 1, 0.88] }}
                />
              ))}
            </AnimatePresence>

            <AnimatePresence>
              {tubeFourGasIds.map((id) => (
                <TubeFourGas key={id} id={id} />
              ))}
            </AnimatePresence>
          </div>

          {!tubeFourAcidAdded && (
            <section className="mt-6 rounded-2xl border border-slate-200 bg-white/85 p-5 md:p-6">
              <div className="text-center">
                <h2 className="text-xl font-bold text-slate-800">Thao Tác Ống Nghiệm 4</h2>
                <p className="mt-2 text-sm text-slate-600">
                  Nghiêng ống nghiệm rồi dùng pipet nhỏ chậm H₂SO₄ đặc theo thành ống nghiệm đã có sẵn KNO₂.
                </p>
              </div>
              <div className="mt-5 flex justify-center">
                <button
                  type="button"
                  onClick={handleAddTubeFourAcid}
                  disabled={tubeFourAcidAdded}
                  className="rounded-xl bg-amber-600 px-5 py-2.5 font-semibold text-white transition-colors hover:bg-amber-700 disabled:bg-slate-400"
                >
                  {tubeFourAcidAdded ? 'Đã nhỏ H₂SO₄ đặc' : 'Nghiêng ống và nhỏ H₂SO₄ đặc'}
                </button>
              </div>
            </section>
          )}

          {tubeFourAcidAdded && (
            <div className="mt-6 text-center">
              <div className="text-sm font-semibold text-amber-700">Khí nâu đỏ thoát mạnh, phản ứng tỏa nhiệt.</div>
              <div className="mt-3 text-sm md:text-base font-semibold text-slate-700">
                3KNO₂ + H₂SO₄(đặc) → K₂SO₄ + KNO₃ + 2NO↑ + H₂O
              </div>
              <div className="mt-4">
                <div className="flex flex-wrap items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={replayTubeFourReaction}
                    className="rounded-xl bg-cyan-600 px-5 py-2.5 font-semibold text-white transition-colors hover:bg-cyan-700"
                  >
                    Phát lại phản ứng
                  </button>
                  <button
                    type="button"
                    onClick={showAllTubesSummary}
                    className="rounded-xl bg-slate-700 px-5 py-2.5 font-semibold text-white transition-colors hover:bg-slate-800"
                  >
                    Xem 4 ống nghiệm
                  </button>
                </div>
              </div>
            </div>
          )}

        </section>
      </main>
    );
  }

  if (currentTube === 5) {
    return (
      <main className="min-h-screen px-4 py-10 md:py-14">
        <section className="mx-auto w-full max-w-6xl rounded-3xl border border-slate-200/70 bg-white/85 p-6 md:p-10 shadow-xl backdrop-blur-sm">
          <div className="mb-5 flex flex-wrap items-center gap-3">
            <a
              href="/"
              className="inline-flex items-center rounded-lg border border-slate-300 px-3 py-1.5 text-sm font-semibold text-slate-700 hover:bg-slate-100"
            >
              Back
            </a>
            <button
              type="button"
              onClick={setupTubeOne}
              className="inline-flex items-center rounded-lg border border-slate-300 px-3 py-1.5 text-sm font-semibold text-slate-700 hover:bg-slate-100"
            >
              Ống nghiệm 1
            </button>
            <button
              type="button"
              onClick={setupTubeTwo}
              className="inline-flex items-center rounded-lg border border-slate-300 px-3 py-1.5 text-sm font-semibold text-slate-700 hover:bg-slate-100"
            >
              Ống nghiệm 2
            </button>
            <button
              type="button"
              onClick={setupTubeThree}
              className="inline-flex items-center rounded-lg border border-slate-300 px-3 py-1.5 text-sm font-semibold text-slate-700 hover:bg-slate-100"
            >
              Ống nghiệm 3
            </button>
            <button
              type="button"
              onClick={setupTubeFour}
              className="inline-flex items-center rounded-lg border border-slate-300 px-3 py-1.5 text-sm font-semibold text-slate-700 hover:bg-slate-100"
            >
              Ống nghiệm 4
            </button>
            <span className="rounded-full bg-slate-100 px-3 py-1 text-sm font-semibold text-slate-600">Tổng hợp 4 ống nghiệm</span>
          </div>

          <header className="mb-8 text-center">
            <h1 className="text-2xl md:text-3xl font-bold text-slate-800">Tổng Hợp 4 Ống Nghiệm</h1>
            <p className="mt-2 text-sm md:text-base text-slate-600">
              Trạng thái cuối của cả 4 phản ứng được giữ cùng lúc trên một màn hình.
            </p>
          </header>

          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            <SummaryTube title="Ống nghiệm 1" variant={1} />
            <SummaryTube title="Ống nghiệm 2" variant={2} />
            <SummaryTube title="Ống nghiệm 3" variant={3} />
            <SummaryTube title="Ống nghiệm 4" variant={4} />
          </div>
        </section>
      </main>
    );
  }

  const startDropping = () => {
    if (isDropping) return;

    clearTimers();
    setIsDropping(true);
    setLiquidLevel(INITIAL_KMNO4_LEVEL);
    setKmno4Level(INITIAL_KMNO4_LEVEL);
    setDropIds([]);
    setGasIds([]);
    setShowQuestion(true);
    setTubeTilted(false);
    setReactionStarted(false);
    setPipetteFillLevel(38);
    setPipetteLiquidStyle('bg-cyan-100');

    for (let i = 0; i < TOTAL_DROPS; i += 1) {
      const createDropTimer = setTimeout(() => {
        const id = Date.now() + i;
        setDropIds((prev) => [...prev, id]);

        const removeTimer = setTimeout(() => {
          setDropIds((prev) => prev.filter((dropId) => dropId !== id));
        }, 520);
        timersRef.current.push(removeTimer);

        setLiquidLevel((prev) => Math.min(prev + LEVEL_PER_DROP, TARGET_LIQUID_LEVEL));
        setKmno4Level((prev) => Math.max(prev - INITIAL_KMNO4_LEVEL / TOTAL_DROPS, 0));

        const gasCreateTimer = setTimeout(() => {
          const gasId = Date.now() + 1000 + i;
          setGasIds((prev) => [...prev, gasId]);

          const gasRemoveTimer = setTimeout(() => {
            setGasIds((prev) => prev.filter((currentId) => currentId !== gasId));
          }, 1900);
          timersRef.current.push(gasRemoveTimer);
        }, 120);
        timersRef.current.push(gasCreateTimer);
      }, i * DROP_INTERVAL_MS);

      timersRef.current.push(createDropTimer);
    }

    const finishTimer = setTimeout(() => {
      setIsDropping(false);
      setReactionStarted(true);
      setShowQuestion(true);
    }, TOTAL_DROPS * DROP_INTERVAL_MS + 600);

    timersRef.current.push(finishTimer);
  };

  const handleChooseChemical = (chemical) => {
    if (!showQuestion || isDropping) return;
    if (selectedCorrect.includes(chemical.id) || brokenBottles.includes(chemical.id)) return;

    if (chemical.correct) {
      setSelectedCorrect((prev) => [...prev, chemical.id]);
      return;
    }

    setBrokenBottles((prev) => [...prev, chemical.id]);
  };

  const animateReagent = (setIds, makeId) => {
    for (let i = 0; i < 4; i += 1) {
      const createTimer = setTimeout(() => {
        const id = Date.now() + i;
        setIds((prev) => [...prev, id]);

        const removeTimer = setTimeout(() => {
          setIds((prev) => prev.filter((dropId) => dropId !== id));
        }, 700);
        timersRef.current.push(removeTimer);
      }, i * 280);

      timersRef.current.push(createTimer);
    }

    const finishTimer = setTimeout(makeId, 1200);
    timersRef.current.push(finishTimer);
  };

  const handleAddKMnO4 = () => {
    if (kmno4Added || selectedCorrect.length < 2) return;
    setPipetteLiquidStyle('bg-violet-400');
    setPipetteFillLevel(52);
    for (let i = 0; i < 4; i += 1) {
      const fillTimer = setTimeout(() => {
        setPipetteFillLevel(52 - (i + 1) * 8);
        setKmno4Level((prev) => Math.min(prev + 6, INITIAL_KMNO4_LEVEL));
      }, i * 280);
      timersRef.current.push(fillTimer);
    }
    animateReagent(setKmno4DropIds, () => {
      setKmno4Added(true);
      setPipetteFillLevel(24);
    });
  };

  const handleAddAcid = () => {
    if (!kmno4Added || acidAdded) return;
    setTubeTilted(true);
    setPipetteLiquidStyle('bg-slate-50');
    setPipetteFillLevel(34);
    animateReagent(setAcidDropIds, () => {
      setAcidAdded(true);
      const straightenTimer = setTimeout(() => {
        setTubeTilted(false);
      }, 220);
      timersRef.current.push(straightenTimer);
    });
  };

  const replayPhenomenon = () => {
    clearTimers();
    setIsDropping(false);
    setDropIds([]);
    setGasIds([]);
    setReactionStarted(false);
    setLiquidLevel(INITIAL_KMNO4_LEVEL);
    setKmno4Level(INITIAL_KMNO4_LEVEL);
    setShowQuestion(true);
    setTubeTilted(false);
    setKmno4Added(true);
    setAcidAdded(true);
    setPipetteFillLevel(38);
    setPipetteLiquidStyle('bg-cyan-100');
    startDropping();
  };

  return (
    <main className="min-h-screen px-4 py-10 md:py-14">
      <section className="mx-auto w-full max-w-4xl rounded-3xl border border-slate-200/70 bg-white/85 p-6 md:p-10 shadow-xl backdrop-blur-sm">
        <div className="mb-5 flex flex-wrap items-center gap-3">
          <a
            href="/"
            className="inline-flex items-center rounded-lg border border-slate-300 px-3 py-1.5 text-sm font-semibold text-slate-700 hover:bg-slate-100"
          >
            Back
          </a>
          <button
            type="button"
            onClick={setupTubeTwo}
            className="inline-flex items-center rounded-lg border border-slate-300 px-3 py-1.5 text-sm font-semibold text-slate-700 hover:bg-slate-100"
          >
            Ống nghiệm 2
          </button>
          <button
            type="button"
            onClick={setupTubeThree}
            className="inline-flex items-center rounded-lg border border-slate-300 px-3 py-1.5 text-sm font-semibold text-slate-700 hover:bg-slate-100"
          >
            Ống nghiệm 3
          </button>
          <button
            type="button"
            onClick={setupTubeFour}
            className="inline-flex items-center rounded-lg border border-slate-300 px-3 py-1.5 text-sm font-semibold text-slate-700 hover:bg-slate-100"
          >
            Ống nghiệm 4
          </button>
        </div>

        <header className="text-center mb-8">
          <h1 className="text-2xl md:text-3xl font-bold text-slate-800">Ống thứ nhất</h1>
          {!reactionStarted && (
            <p className="mt-2 text-sm md:text-base text-slate-600">
              Hãy chọn hóa chất đúng, thao tác với KMnO₄ và H₂SO₄ trước, sau đó mới nhỏ KNO₂ vào ống nghiệm.
            </p>
          )}
        </header>

        <div className="relative mx-auto h-[470px] w-[88%] max-w-[40rem] rounded-2xl border border-slate-200 bg-gradient-to-b from-slate-50 to-slate-100/70 overflow-hidden">
          <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-b from-slate-300 to-slate-400" />

          <motion.div
            className="absolute left-1/2 top-[-0.1rem] -translate-x-1/2"
            animate={{
              x: tubeTilted ? '2.1rem' : '-0.08rem',
              y: tubeTilted ? '2rem' : 0,
            }}
            transition={{ duration: 0.45, ease: 'easeOut' }}
          >
            <motion.div
              className="relative h-[126px] w-[76px]"
              animate={{ rotate: tubeTilted ? 18 : 30 }}
              transition={{ duration: 0.45, ease: 'easeOut' }}
            >
              <div style={{width: '1.7rem'}} className="absolute left-1/2 top-0 h-11 -translate-x-1/2 rounded-[20px] bg-slate-700 shadow-[inset_0_-4px_0_rgba(0,0,0,0.18)]" />
              <div style={{width: '1.5rem'}} className="absolute left-1/2 top-8 h-6 -translate-x-1/2 rounded-[14px] bg-slate-700" />

              <div className="absolute left-1/2 top-[2.7rem] h-[70px] w-[16px] -translate-x-1/2 rounded-b-[14px] rounded-t-[8px] border-2 border-slate-700 bg-white overflow-hidden">
                <div className="absolute left-[3px] top-[4px] bottom-[18px] w-[2px] rounded-full bg-slate-200/90" />
                <motion.div
                  className={`absolute inset-x-[1px] bottom-[1px] rounded-b-[12px] ${pipetteLiquidStyle}`}
                  animate={{ height: `${pipetteFillLevel}px` }}
                  transition={{ duration: 0.26, ease: 'easeOut' }}
                />
                <motion.div
                  className={`absolute inset-x-[2px] h-[2px] rounded-full ${pipetteLiquidStyle === 'bg-violet-400' ? 'bg-violet-200/90' : 'bg-cyan-200/90'}`}
                  animate={{ bottom: `${Math.max(pipetteFillLevel - 1, 1)}px` }}
                  transition={{ duration: 0.26, ease: 'easeOut' }}
                />
              </div>

              <div className="absolute left-1/2 top-[6.95rem] h-[18px] w-[12px] -translate-x-1/2">
                <div className="absolute left-0 top-0 h-full w-[2px] rounded-full bg-slate-700" />
                <div className="absolute right-0 top-0 h-full w-[2px] rounded-full bg-slate-700" />
              </div>
            </motion.div>
          </motion.div>

          <div className="absolute left-1/2 top-[9.1rem] -translate-x-1/2">
            <motion.div
              className="relative w-16 h-[220px]"
              animate={{ rotate: tubeTilted ? 18 : 0, x: tubeTilted ? 14 : 0, y: tubeTilted ? 8 : 0 }}
              transition={{ duration: 0.45, ease: 'easeOut' }}
            >
              <div className="absolute left-1/2 top-0 -translate-x-1/2 w-12 h-3 rounded-full border border-slate-300 bg-gradient-to-b from-slate-100 to-slate-300" />

              <div className="absolute left-1/2 top-2 -translate-x-1/2 w-10 h-[205px] rounded-b-[20px] rounded-t-sm border border-slate-300 bg-gradient-to-r from-slate-200/70 via-slate-50/40 to-slate-200/70 overflow-hidden shadow-[inset_0_0_10px_rgba(255,255,255,0.55)]">
                <div className="absolute inset-y-2 left-1.5 w-1.5 rounded-full bg-white/60" />

                <motion.div
                  className="absolute inset-x-0 bottom-0 rounded-b-[18px] border-t border-violet-300/90 bg-gradient-to-b from-violet-200/50 to-violet-400/60"
                  animate={{ height: `${kmno4Level}%`, opacity: kmno4Level > 0 ? 0.95 : 0 }}
                  transition={{ duration: 0.28, ease: 'easeOut' }}
                >
                  <div className="absolute inset-x-1 top-0 h-[3px] rounded-full bg-white/40" />
                </motion.div>

                <motion.div
                  className={`absolute inset-x-0 bottom-0 rounded-b-[18px] border-t ${
                    reactionStarted
                      ? 'border-cyan-200/80 bg-gradient-to-b from-cyan-50/45 to-cyan-100/55'
                      : 'border-cyan-200/80 bg-gradient-to-b from-cyan-50/40 to-cyan-100/65'
                  }`}
                  animate={{ height: `${visibleLiquidLevel}%`, opacity: reactionStarted ? 0.72 : 0.38 }}
                  transition={{ duration: 0.28, ease: 'easeOut' }}
                >
                  <div className="absolute inset-x-1 top-0 h-[3px] rounded-full bg-white/60" />
                </motion.div>
              </div>
            </motion.div>
          </div>

          <AnimatePresence>
            {selectedCorrect.map((chemicalId) => {
              const chemical = CHEMICAL_OPTIONS.find((item) => item.id === chemicalId);
              if (!chemical) return null;

              return (
                <motion.div
                  key={chemical.id}
                  className={`absolute bottom-[5.2rem] ${chemical.placedClass} -translate-x-1/2`}
                  initial={{ opacity: 0, y: 24, scale: 0.9 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.35, ease: 'easeOut' }}
                >
                  <ChemicalBottle label={chemical.label} liquidClass={chemical.liquidClass} compact />
                </motion.div>
              );
            })}
          </AnimatePresence>

          <AnimatePresence>
            {dropIds.map((id) => (
              <Drop key={id} id={id} />
            ))}
          </AnimatePresence>

          <AnimatePresence>
            {kmno4DropIds.map((id) => (
              <ReagentDrop
                key={id}
                id={id}
                className="left-[calc(50%+0.35rem)] top-[6.55rem] -translate-x-1/2"
                colorClass="border-violet-300 bg-violet-400"
                animate={{ y: 96, opacity: [0.95, 1, 0.65, 0], scale: [0.95, 1, 0.85] }}
              />
            ))}
          </AnimatePresence>

          <AnimatePresence>
            {acidDropIds.map((id) => (
              <ReagentDrop
                key={id}
                id={id}
                className="left-[calc(50%+2.9rem)] top-[7.55rem]"
                colorClass="border-slate-200 bg-white"
                animate={{ x: -38, y: 144, opacity: [0.95, 1, 0.78, 0], scale: [0.9, 1, 0.88] }}
              />
            ))}
          </AnimatePresence>

          <AnimatePresence>
            {gasIds.map((id) => (
              <GasBubble key={id} id={id} />
            ))}
          </AnimatePresence>

          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 text-xs font-semibold text-slate-600">
            Muc dung dich: {Math.round((liquidLevel / TARGET_LIQUID_LEVEL) * 100)}%
          </div>
        </div>

        {acidAdded && !reactionStarted && (
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={startDropping}
              disabled={isDropping}
              className="px-5 py-2.5 rounded-xl bg-cyan-600 hover:bg-cyan-700 disabled:bg-slate-400 text-white font-semibold transition-colors"
            >
              {isDropping ? 'Đang nhỏ...' : 'Nhỏ KNO₂ vào ống nghiệm'}
            </button>
          </div>
        )}

        {showQuestion && !reactionStarted && selectedCorrect.length < 2 && (
          <section className="mt-8 rounded-2xl border border-slate-200 bg-slate-50/85 p-5 md:p-6">
            <div className="text-center">
              <h2 className="text-xl font-bold text-slate-800">Hãy chọn hóa chất đúng</h2>
              <p className="mt-2 text-sm text-slate-600">
                Chọn trong 5 lọ hóa chất. Chọn đúng thì lọ sẽ nằm kề ống nghiệm, chọn sai thì lọ sẽ bị vỡ.
              </p>
            </div>

            <div className="mt-6 flex flex-wrap items-end justify-center gap-4 md:gap-6">
              {CHEMICAL_OPTIONS.map((chemical) => {
                const isPlaced = selectedCorrect.includes(chemical.id);
                const isBroken = brokenBottles.includes(chemical.id);

                return (
                  <button
                    key={chemical.id}
                    type="button"
                    onClick={() => handleChooseChemical(chemical)}
                    disabled={isPlaced || isBroken}
                    className="rounded-2xl border border-slate-200 bg-white px-3 py-4 shadow-sm transition hover:-translate-y-1 hover:shadow-md disabled:cursor-default disabled:hover:translate-y-0 disabled:hover:shadow-sm"
                  >
                    {isBroken ? (
                      <BrokenBottle label={chemical.label} liquidClass={chemical.liquidClass} />
                    ) : (
                      <ChemicalBottle label={chemical.label} liquidClass={chemical.liquidClass} />
                    )}
                    <div className="mt-3 text-center text-sm font-semibold text-slate-700">
                      {isPlaced ? 'Đã đặt cạnh ống nghiệm' : isBroken ? 'Lọ đã vỡ' : 'Chọn hóa chất'}
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="mt-5 text-center text-sm font-semibold text-slate-700">
              Đã chọn đúng: {selectedCorrect.length}/2
              {selectedCorrect.length === 2 && <span className="ml-2 text-emerald-600">Hoàn thành bước chọn hóa chất.</span>}
            </div>
          </section>
        )}

        {selectedCorrect.length === 2 && !reactionStarted && !acidAdded && (
          <section className="mt-6 rounded-2xl border border-slate-200 bg-white/85 p-5 md:p-6">
            <div className="text-center">
              <h2 className="text-xl font-bold text-slate-800">Thao Tác Tiếp Theo</h2>
              <p className="mt-2 text-sm text-slate-600">
                Bắt đầu dùng pipet cho KMnO₄ vào ống nghiệm, sau đó nghiêng ống và nhỏ từ từ H₂SO₄ theo thành ống nghiệm. Sau khi hoàn tất mới nhỏ KNO₂.
              </p>
            </div>

            <div className="mt-5 flex flex-wrap justify-center gap-3">
              {!acidAdded && (
                <button
                  type="button"
                  onClick={handleAddKMnO4}
                  disabled={kmno4Added}
                  className="rounded-xl bg-violet-600 px-5 py-2.5 font-semibold text-white transition-colors hover:bg-violet-700 disabled:bg-slate-400"
                >
                  {kmno4Added ? 'Đã nhỏ KMnO₄' : 'Dùng pipet nhỏ KMnO₄'}
                </button>
              )}

              <button
                type="button"
                onClick={handleAddAcid}
                disabled={!kmno4Added || acidAdded}
                className="rounded-xl bg-amber-600 px-5 py-2.5 font-semibold text-white transition-colors hover:bg-amber-700 disabled:bg-slate-400"
              >
                {acidAdded ? 'Đã nhỏ H₂SO₄ theo thành ống' : 'Nghiêng ống và nhỏ H₂SO₄'}
              </button>
            </div>

            <div className="mt-4 text-center text-sm font-semibold text-slate-700">
              {!kmno4Added && 'Bước 1: Thêm KMnO₄ vào ống nghiệm.'}
              {kmno4Added && !acidAdded && 'Bước 2: Nghiêng ống nghiệm và nhỏ H₂SO₄ dọc theo thành ống.'}
              {acidAdded && !isDropping && 'Bước 3: Nhỏ KNO₂ vào ống nghiệm để bắt đầu phản ứng.'}
              {acidAdded && isDropping && 'Đang nhỏ KNO₂ vào ống nghiệm.'}
            </div>
          </section>
        )}

        {reactionStarted && (
          <section className="mt-6 rounded-2xl border border-slate-200 bg-white/85 p-5 md:p-6 text-center">
            <h2 className="text-xl font-bold text-slate-800">Kết Quả Phản Ứng</h2>
            <p className="mt-3 text-sm font-semibold text-emerald-600">
              Màu tím nhạt dần rồi mất hẳn, mức dung dịch tăng lên và khí nâu đỏ đang bay lên.
            </p>
            <p className="mt-3 text-sm md:text-base font-semibold text-slate-700">
              5KNO₂ + 2KMnO₄ + 3H₂SO₄ → 5KNO₃ + 2MnSO₄ + K₂SO₄ + 3H₂O
            </p>
            <div className="mt-5">
              <div className="flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={replayPhenomenon}
                  className="rounded-xl bg-cyan-600 px-5 py-2.5 font-semibold text-white transition-colors hover:bg-cyan-700"
                >
                  Phát lại hiện tượng
                </button>
                <button
                  type="button"
                  onClick={setupTubeTwo}
                  className="rounded-xl bg-slate-700 px-5 py-2.5 font-semibold text-white transition-colors hover:bg-slate-800"
                >
                  Tiếp tới ống nghiệm 2
                </button>
              </div>
              </div>
            </section>
          )}

        </section>
      </main>
    );
  }

function HomePage() {
  return (
    <main className="min-h-screen px-4 py-10 md:py-14">
      <section className="mx-auto w-full max-w-2xl rounded-3xl border border-slate-200/70 bg-white/85 p-6 md:p-10 shadow-xl backdrop-blur-sm text-center">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800">Chem Lab Demo Routes</h1>
        <p className="mt-2 text-slate-600">Mo route demo theo yeu cau tai URL ben duoi.</p>
        <div className="mt-6">
          <a
            href="/demo1"
            className="inline-flex items-center rounded-xl bg-cyan-600 px-5 py-2.5 text-white font-semibold hover:bg-cyan-700"
          >
            Open /demo1
          </a>
        </div>
      </section>
    </main>
  );
}

export default function App() {
  const pathname = window.location.pathname.toLowerCase();
  if (pathname === '/demo1') return <Demo1Page />;
  return <HomePage />;
}
