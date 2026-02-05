import { useEffect, useState, useRef } from "react";
import styled, { keyframes, css } from "styled-components";

import rainSound from './sounds/rain.mp3';
import forestSound from './sounds/forest.mp3';
import oceanSound from './sounds/ocean.mp3';
import fireSound from './sounds/fire.mp3';
import pianoSound from './sounds/piano.mp3';

const breatheAnimation = keyframes`
  0% { transform: scale(1); opacity: 0.8; }
  50% { transform: scale(1.4); opacity: 1; }
  100% { transform: scale(1); opacity: 0.8; }
`;

const floatUpFullScreen = keyframes`
  0% { transform: translateY(100vh) translateX(0); opacity: 0; }
  10% { opacity: 1; }
  90% { opacity: 1; }
  100% { transform: translateY(-10vh) translateX(20px); opacity: 0; }
`;

const popIn = keyframes`
  0% { transform: scale(0.8); opacity: 0; }
  20% { transform: scale(1.1); opacity: 1; }
  80% { transform: scale(1); opacity: 1; }
  100% { transform: scale(0.8); opacity: 0; }
`;

const slideUp = keyframes`
  from { transform: translateY(100px); opacity: 0; }
  to { transform: translateY(0); opacity: 1; }
`;

const progressShrink = keyframes`
  from { width: 100%; }
  to { width: 0%; }
`;


const Page = styled.div`
  min-height: 100vh;
  width: 100vw;
  display: flex; flex-direction: column; align-items: center; justify-content: center;
  background: ${props => props.theme.background}; 
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  overflow: hidden;
  transition: background 0.3s ease;
`;

const ContentWrapper = styled.div`
  display: flex; align-items: flex-start; gap: 40px; flex-wrap: wrap; justify-content: center;
  @media (max-width: 900px) { flex-direction: column; align-items: center; }
`;

const TimerCard = styled.div`
  background: ${props => props.theme.cardBg};
  backdrop-filter: ${props => props.theme.backdropFilter};
  border-radius: ${props => props.theme.borderRadius};
  box-shadow: ${props => props.theme.shadow};
  padding: 50px 60px;
  display: flex; flex-direction: column; align-items: center;
  border: 1px solid rgba(0,0,0,0.1);
  min-width: 380px; max-width: 450px; text-align: center; position: relative;
  transition: all 0.3s ease;
`;

const BreakContainer = styled.div`
  display: flex;
  width: 100vw;
  height: 100vh;
  padding: 20px;
  box-sizing: border-box;
  gap: 20px;
`;

const GameCanvas = styled.div`
  flex: 1;
  background: rgba(255,255,255,0.3);
  border-radius: 30px;
  border: 2px solid rgba(255,255,255,0.5);
  position: relative;
  overflow: hidden;
  cursor: crosshair;
  display: flex; align-items: center; justify-content: center;
  box-shadow: inset 0 0 50px rgba(0,0,0,0.05);
`;

const SidebarCard = styled.div`
  width: 300px;
  background: ${props => props.theme.cardBg};
  backdrop-filter: ${props => props.theme.backdropFilter};
  border-radius: 30px;
  box-shadow: ${props => props.theme.shadow};
  padding: 30px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  border: 1px solid rgba(0,0,0,0.1);
`;

const Title = styled.h1` color: ${props => props.theme.textColor}; margin: 0 0 10px 0; font-size: 28px; font-weight: 800; `;

const TimeText = styled.div`
  font-size: 60px; font-weight: 700; 
  color: ${props => props.theme.textColor}; 
  margin: 10px 0;
  font-variant-numeric: tabular-nums; 
  text-shadow: ${props => props.theme.mode === 'vibrant' ? '2px 2px 0px rgba(255,255,255,0.5)' : 'none'};
`;

const GameSelector = styled.div`
  display: flex; flex-direction: column; gap: 10px; width: 100%; margin: 20px 0;
`;

const GameBtn = styled.button`
  background: ${props => props.active ? props.theme.colors.break : "transparent"};
  color: ${props => props.active ? "white" : props.theme.subTextColor};
  border: 2px solid ${props => props.theme.colors.break};
  padding: 10px;
  border-radius: 15px;
  cursor: pointer;
  font-size: 16px;
  font-weight: bold;
  transition: all 0.2s;
  &:hover { transform: scale(1.02); }
`;

const Bubble = styled.div`
  position: absolute;
  top: -100px; 
  width: ${props => props.size}px; height: ${props => props.size}px;
  background: radial-gradient(circle at 30% 30%, rgba(255,255,255,0.9), rgba(100, 2, 104, 0.87));
  border: 1px solid rgba(255,255,255,0.6);
  border-radius: 50%;
  left: ${props => props.left}%;
  cursor: pointer;
  animation: ${floatUpFullScreen} ${props => props.speed}s linear infinite;
  &:active { transform: scale(1.2); opacity: 0; transition: 0.1s; }
`;

const StarObj = styled.div`
  position: absolute;
  font-size: 80px; 
  cursor: pointer;
  top: ${props => props.top}%;
  left: ${props => props.left}%;
  transition: all 1.2s ease-in-out; 
  filter: drop-shadow(0 8px 8px rgba(0,0,0,0.1));
  user-select: none;
  &:hover { transform: scale(1.1) rotate(15deg); }
  &:active { transform: scale(0.9); }
`;

const ColorShape = styled.div`
  width: 300px; height: 300px;
  background-color: ${props => props.color};
  border-radius: 50%; 
  cursor: pointer;
  transition: background-color 0.8s ease; 
  box-shadow: 0 20px 40px rgba(0,0,0,0.1);
  display: flex; align-items: center; justify-content: center;
  font-size: 24px; color: rgba(255,255,255,0.8); font-weight: bold;
  user-select: none;
  &:active { transform: scale(0.95); }
`;

const TaskListContainer = styled.div` 
width: 100%; 
margin-top: 20px; 
text-align: left; 
`;

const TaskItem = styled.div`
 display: flex; 
 align-items: center; 
 gap: 10px; padding: 10px; 
 background: ${props => props.active ? "rgba(0,0,0,0.05)" : "transparent"}; 
 border-radius: 10px; 
 margin-bottom: 5px; 
 opacity: ${props => props.done ? 0.5 : 1}; 
 `;

const Checkbox = styled.div`
  width: 20px;
  height: 20px;
  border-radius: 5px;
  border: 2px solid ${props => props.theme.colors.work};
  background: ${props => props.checked 
    ? props.theme.colors.work 
    : "transparent"};
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-weight: bold;
  font-size: 12px;
`;

const SoundPanel = styled.div`
  background: ${props => props.theme.cardBg};
  backdrop-filter: ${props => props.theme.backdropFilter};
  border-radius: ${props => props.theme.borderRadius};
  box-shadow: ${props => props.theme.shadow};
  padding: 30px;
  width: 250px;
  display: flex;
  flex-direction: column;
  gap: 15px;
  border: 1px solid rgba(0,0,0,0.1);
`;

const SoundHeader = styled.h3`
  margin: 0 0 10px 0;
  color: ${props => props.theme.textColor};
  font-size: 18px;
  display: flex;
  align-items: center;
  gap: 10px;
`;

const SoundButton = styled.button`
  background: ${props => props.active 
    ? props.theme.colors.calm 
    : "rgba(0,0,0,0.05)"};
  border: 2px solid ${props => props.active 
    ? props.theme.colors.calm 
    : "transparent"};
  color: ${props => props.active 
    ? "white" 
    : props.theme.subTextColor};
  padding: 15px;
  border-radius: 20px;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 15px;
  transition: all 0.2s;
  text-align: left;
  box-shadow: ${props => props.active 
    ? "0 4px 12px rgba(0,0,0,0.1)" 
    : "none"};

  &:hover {
    transform: translateX(5px);
  }
`;

const SoundIcon = styled.span`
  font-size: 24px;
`;

const SoundLabel = styled.span`
  font-size: 16px;
  font-weight: 600;
`;

const FloatingMessage = styled.div`
  position: absolute;
  top: 100px;
  background: ${props => props.theme.cardBg};
  padding: 15px 25px;
  border-radius: 50px;
  color: ${props => props.theme.colors.work};
  font-weight: 800;
  font-size: 20px;
  box-shadow: 0 10px 25px rgba(0,0,0,0.15);
  border: 2px solid ${props => props.theme.colors.work};
  animation: ${popIn} 4s ease-in-out forwards;
  z-index: 20;
  pointer-events: none;
  white-space: nowrap;
`;

const ButtonRow = styled.div`
  display: flex;
  gap: 20px;
  margin-top: 30px;
  justify-content: center;
  width: 100%;
`;

const Button = styled.button`
  padding: 15px 35px;
  border-radius: 50px;
  border: none;
  font-size: 18px;
  font-weight: bold;
  cursor: pointer;
  background: ${props => props.color || props.theme.colors.work};
  color: ${props => props.theme.colors.buttonText};
  box-shadow: 0 5px 15px rgba(0,0,0,0.1);

  &:hover {
    opacity: 0.9;
    transform: translateY(-2px);
  }
`;

const NextModePopup = styled.div`
  position: fixed;
  bottom: 30px;
  right: 30px;
  background: ${props => props.theme.cardBg};
  border-radius: 25px;
  padding: 25px;
  box-shadow: 0 20px 50px rgba(0,0,0,0.2);
  border: 4px solid ${props => props.theme.colors.work};
  animation: ${slideUp} 0.5s ease-out;
  z-index: 100;
  width: 320px;
  text-align: center;
  overflow: hidden;
`;

const PopupTitle = styled.h3`
  margin: 0 0 10px 0;
  color: ${props => props.theme.textColor};
  font-size: 22px;
`;

const PopupDesc = styled.p`
  color: ${props => props.theme.subTextColor};
  margin: 0 0 20px 0;
  font-size: 16px;
`;

const PopupButton = styled.button`
  width: 100%;
  padding: 12px;
  border-radius: 15px;
  border: none;
  background: ${props => props.theme.colors.work};
  color: ${props => props.theme.colors.buttonText};
  font-weight: bold;
  font-size: 18px;
  cursor: pointer;
  transition: transform 0.2s;

  &:hover {
    transform: scale(1.02);
  }
`;

const CountdownBar = styled.div`
  height: 6px;
  background: #e2e8f0;
  width: 100%;
  position: absolute;
  bottom: 0;
  left: 0;
`;

const CountdownFill = styled.div`
  height: 100%;
  background: #facc15;
  width: 100%;
  animation: ${progressShrink} 10s linear forwards;
`;

const BreathingContainer = styled.div`
  height: 250px;
  display: flex;
  align-items: center;
  justify-content: center;
`;

const BreathingCircle = styled.div`
  width: 150px;
  height: 150px;
  border-radius: 50%;
  background: ${props => props.theme.colors.calm};
  opacity: 0.7;
  animation: ${breatheAnimation} 6s ease-in-out infinite;
`;

const Circle = styled.div`
  width: 250px;
  height: 250px;
  border-radius: 50%;
  background: conic-gradient(
    ${props => props.theme.colors.work} ${props => props.progress}%,
    #e2e8f0 0%
  );
  display: flex;
  align-items: center;
  justify-content: center;
`;

const CircleInner = styled.div`
  width: 210px;
  height: 210px;
  background: ${props => props.theme.cardBg};
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
`;

const AUDIO_PRESETS = [
  { id: 'none', label: 'No Sound', icon: '🤫', src: null }, 
  { id: 'rain', label: 'Soft Rain', icon: '🌧️', src: rainSound }, 
  { id: 'forest', label: 'Forest Birds', icon: '🌲', src: forestSound }, 
  { id: 'ocean', label: 'Ocean Waves', icon: '🌊', src: oceanSound },   
  { id: 'fire', label: 'Cozy Fire', icon: '🔥', src: fireSound },     
  { id: 'piano', label: 'Calm Piano', icon: '🎹', src: pianoSound }    
];
const FOCUS_MESSAGES = ["You are doing great! 🌟", "Keep up the good work! 🚀", "You are super focused! 🧠", "Almost there!", "Great job!"];
const PASTEL_COLORS = ["#d30f01", "#c75102", "#89db05", "#009760", "#0022ac", "#b6222e", "#009cb8"];

export default function TimerPage({ mode, data, onBack, onSwitchMode }) {
  
  const isTaskMode = mode === 'work' && typeof data === 'object' && data.subTasks;
  const [totalSeconds, setTotalSeconds] = useState(isTaskMode ? data.subTasks[0].time * 60 : (typeof data === 'number' ? data : 15) * 60);
  const [time, setTime] = useState(totalSeconds);
  const [paused, setPaused] = useState(false);
  
  const [currentSubtaskIdx, setCurrentSubtaskIdx] = useState(0);
  const [tasks, setTasks] = useState(isTaskMode ? data.subTasks : []);
  const [focusMessage, setFocusMessage] = useState(null);

  const [currentSoundIdx, setCurrentSoundIdx] = useState(0); 
  const audioRef = useRef(new Audio());

  const [breakGame, setBreakGame] = useState('bubbles'); 
  const [bubbles, setBubbles] = useState([]);
  const [starPos, setStarPos] = useState({ top: 50, left: 50 });
  const [colorIdx, setColorIdx] = useState(0);

  const [showPopup, setShowPopup] = useState(false);

  useEffect(() => {
    if (mode === 'break' && !paused && breakGame === 'bubbles') {
        const interval = setInterval(() => {
            setBubbles(curr => [
                ...curr.slice(-15), 
                { 
                    id: Date.now(), 
                    left: Math.random() * 95, 
                    size: 40 + Math.random() * 60, 
                    speed: 5 + Math.random() * 5 
                }
            ]);
        }, 600);
        return () => clearInterval(interval);
    }
  }, [mode, paused, breakGame]);

  const handlePopBubble = (id) => {
    setBubbles(curr => curr.filter(b => b.id !== id));
  };

  const moveStar = () => {
    setStarPos({
        top: 10 + Math.random() * 80,
        left: 10 + Math.random() * 80
    });
  };

  const cycleColor = () => {
    setColorIdx((prev) => (prev + 1) % PASTEL_COLORS.length);
  };

  useEffect(() => {
    if (mode === 'work' && !paused && time > 0) {
        const messageInterval = setInterval(() => {
            const randomMsg = FOCUS_MESSAGES[Math.floor(Math.random() * FOCUS_MESSAGES.length)];
            setFocusMessage(randomMsg);
            setTimeout(() => setFocusMessage(null), 5000);
        }, 120000); 
        return () => clearInterval(messageInterval);
    }
  }, [mode, paused, time]);

  useEffect(() => {
    if (!paused && time > 0) {
      const interval = setInterval(() => setTime(t => t - 1), 1000);
      return () => clearInterval(interval);
    } 
    else if (time === 0) {
      if (isTaskMode && currentSubtaskIdx < tasks.length) {
         const updatedTasks = [...tasks];
         updatedTasks[currentSubtaskIdx].completed = true;
         setTasks(updatedTasks);
         setFocusMessage(`✅ ${updatedTasks[currentSubtaskIdx].name} Completed!`);
         setTimeout(() => setFocusMessage(null), 4000);

         if (currentSubtaskIdx + 1 < tasks.length) {
            const nextIdx = currentSubtaskIdx + 1;
            setCurrentSubtaskIdx(nextIdx);
            const nextDuration = tasks[nextIdx].time * 60;
            setTotalSeconds(nextDuration);
            setTime(nextDuration);
            setPaused(true); 
         } else {
            if (!showPopup) { setShowPopup(true); audioRef.current.pause(); }
         }
      } 
      else if (!showPopup) {
         setShowPopup(true);
         audioRef.current.pause();
      }
    }
  }, [paused, time, showPopup, isTaskMode, currentSubtaskIdx, tasks]);

  useEffect(() => {
    if (showPopup) {
        const timeout = setTimeout(() => { onBack(); }, 10000); 
        return () => clearTimeout(timeout);
    }
  }, [showPopup, onBack]);

  useEffect(() => {
    if (mode === "calm") {
      audioRef.current.pause();
      const selectedSound = AUDIO_PRESETS[currentSoundIdx];
      if (selectedSound.src) {
        audioRef.current = new Audio(selectedSound.src);
        audioRef.current.loop = true; 
        if (!paused && time > 0) audioRef.current.play().catch(e => console.log(e));
      }
    }
    return () => { audioRef.current.pause(); };
  }, [currentSoundIdx, mode]);

  useEffect(() => {
    if (mode === "calm") {
      const selectedSound = AUDIO_PRESETS[currentSoundIdx];
      if (selectedSound.src) {
        if (paused || time === 0) audioRef.current.pause();
        else audioRef.current.play().catch(e => console.log(e));
      }
    }
  }, [paused, mode, currentSoundIdx, time]);

  const getNextModeText = () => {
    if (mode === 'work') return "Take a Break? ☕";
    if (mode === 'break') return "Relax & Calm? ✨";
    if (mode === 'calm') return "Focus Time? 🧠";
    return "Next Mode";
  };

  const progress = (time / totalSeconds) * 100;
  const formatTime = (seconds) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s.toString().padStart(2, "0")}`;
  };

  //break mode
  if (mode === 'break') {
    return (
      <Page>
        <BreakContainer>
          <GameCanvas>
             {breakGame === 'bubbles' && bubbles.map(b => (
                <Bubble key={b.id} size={b.size} left={b.left} speed={b.speed} onClick={() => handlePopBubble(b.id)} />
             ))}
             {breakGame === 'star' && (
                <StarObj top={starPos.top} left={starPos.left} onClick={moveStar}>⭐</StarObj>
             )}
             {breakGame === 'color' && (
                <ColorShape color={PASTEL_COLORS[colorIdx]} onClick={cycleColor}>Tap</ColorShape>
             )}
          </GameCanvas>
          <SidebarCard>
             <Title>☕ Break Time</Title>
             <TimeText>{formatTime(time)}</TimeText>
             
             <div style={{width:'100%', marginBottom:'20px'}}>
               <p style={{fontWeight:'bold', color:'#64748b', marginBottom:'10px'}}>Choose Activity:</p>
               <GameSelector>
                  <GameBtn active={breakGame === 'bubbles'} onClick={() => setBreakGame('bubbles')}>🫧 Bubbles</GameBtn>
                  <GameBtn active={breakGame === 'star'} onClick={() => setBreakGame('star')}>⭐ Star Chase</GameBtn>
                  <GameBtn active={breakGame === 'color'} onClick={() => setBreakGame('color')}>🎨 Color Tap</GameBtn>
               </GameSelector>
             </div>

             <ButtonRow>
                <Button color="#facc15" onClick={() => setPaused(!paused)}>{paused ? "Resume" : "Pause"}</Button>
                <Button color="#94a3b8" onClick={onBack}>Stop</Button>
             </ButtonRow>
          </SidebarCard>
        </BreakContainer>
        {showPopup && (
          <NextModePopup>
              <PopupTitle>Break Over!</PopupTitle>
              <PopupDesc>Ready to switch modes?</PopupDesc>
              <PopupButton onClick={() => onSwitchMode(mode)}>Start: {getNextModeText()}</PopupButton>
              <CountdownBar><CountdownFill /></CountdownBar>
          </NextModePopup>
        )}
      </Page>
    );
  }
  //calm mode or wokr mode
  return (
    <Page>
      <ContentWrapper>
        <TimerCard>
          <Title>
            {mode === "work" && (isTaskMode ? data.mainTask : "🧠 Focus Time")}
            {mode === "calm" && "✨ Breathe & Relax"}
          </Title>
          {mode === "work" && (
            <>
                {focusMessage && <FloatingMessage>{focusMessage}</FloatingMessage>}
                <Circle progress={progress}>
                    <CircleInner><TimeText>{formatTime(time)}</TimeText></CircleInner>
                </Circle>
                {isTaskMode && (
                  <TaskListContainer>
                    <div style={{fontSize: '12px', fontWeight:'bold', color: '#64748b', marginBottom: '10px'}}>YOUR PLAN</div>
                    {tasks.map((t, i) => (
                      <TaskItem key={t.id} active={i === currentSubtaskIdx} done={t.completed}>
                        <Checkbox checked={t.completed}>{t.completed && '✓'}</Checkbox>
                        <span style={{flex:1, fontWeight: i === currentSubtaskIdx ? 'bold' : 'normal', color: i === currentSubtaskIdx ? '#4b4b7c' : '#64748b'}}>
                          {t.name}
                        </span>
                        <span style={{color:'#64748b'}}>{t.time}m</span>
                      </TaskItem>
                    ))}
                  </TaskListContainer>
                )}
            </>
          )}
                    {mode === "calm" && (
             <><BreathingContainer><BreathingCircle /></BreathingContainer><TimeText>{formatTime(time)}</TimeText></>
          )}

          <ButtonRow>
            <Button color="#facc15" onClick={() => setPaused(!paused)}>
              {paused ? (isTaskMode && time === totalSeconds && currentSubtaskIdx > 0 ? "Start Next" : "Resume") : "Pause"}
            </Button>
            <Button color="#94a3b8" onClick={onBack}>Stop & Back</Button>
          </ButtonRow>
        </TimerCard>

        {mode === "calm" && (
          <SoundPanel>
            <SoundHeader>🎵 Relaxing Sounds</SoundHeader>
            {AUDIO_PRESETS.map((sound, index) => (
              <SoundButton 
                key={sound.id} 
                active={currentSoundIdx === index}
                onClick={() => setCurrentSoundIdx(index)}
              >
                <SoundIcon>{sound.icon}</SoundIcon>
                <SoundLabel>{sound.label}</SoundLabel>
              </SoundButton>
            ))}
          </SoundPanel>
        )}

      </ContentWrapper>

      {showPopup && (
        <NextModePopup>
            <PopupTitle>Session Complete!</PopupTitle>
            <PopupDesc>Great job! Ready to switch modes?</PopupDesc>
            <PopupButton onClick={() => onSwitchMode(mode)}>
                Start: {getNextModeText()}
            </PopupButton>
            <CountdownBar><CountdownFill /></CountdownBar>
        </NextModePopup>
      )}

    </Page>
  );
}