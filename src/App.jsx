import { useState } from "react";
import styled, { keyframes, ThemeProvider } from "styled-components";
import Home from "./Home";
import TimeSelection from "./TimeSelection"; 
import TaskSetup from "./TaskSetup"; 
import TimerPage from "./Timer";
import bg from './Images/background.png'; 

const vibrantTheme = {
  mode: 'vibrant',
  background: `url(${bg}) center/cover no-repeat`,
  cardBg: 'rgba(255, 255, 255, 0.75)',
  backdropFilter: 'blur(20px)',
  textColor: '#4b4b7c',
  subTextColor: '#64648c',
  colors: { work: '#60a5fa', break: '#4ade80', calm: '#c084fc', buttonText: 'white' },
  borderRadius: '40px',
  shadow: '0 15px 35px rgba(0,0,0,0.1)'
};

const simpleTheme = {
  mode: 'simple',
  background: '#f4f4f5',
  cardBg: '#ffffff',
  backdropFilter: 'none',
  textColor: '#1a202c',
  subTextColor: '#4a5568',
  colors: { work: '#7da7d9', break: '#8abf9e', calm: '#bfa6d9', buttonText: '#ffffff' },
  borderRadius: '15px',
  shadow: '0 4px 6px rgba(0,0,0,0.05)'
};

const bounceAnimation = keyframes` 0%, 80%, 100% { transform: scale(0); } 40% { transform: scale(1); } `;
const LoadingContainer = styled.div` width: 100vw; height: 100vh; background: ${props => props.theme.background}; display: flex; flex-direction: column; align-items: center; justify-content: center; `;
const LoadingCard = styled.div` background: ${props => props.theme.cardBg}; backdrop-filter: ${props => props.theme.backdropFilter}; padding: 40px 60px; border-radius: ${props => props.theme.borderRadius}; text-align: center; border: 1px solid rgba(0,0,0,0.1); `;
const DotsWrapper = styled.div` display: flex; gap: 12px; justify-content: center; `;
const Dot = styled.div` width: 18px; height: 18px; background-color: ${props => props.theme.colors.work}; border-radius: 50%; animation: ${bounceAnimation} 1.4s infinite ease-in-out both; animation-delay: ${props => props.delay}; `;

const ModeToggle = styled.button`
  position: absolute; top: 20px; right: 20px;
  background: ${props => props.theme.cardBg}; border: 2px solid ${props => props.theme.colors.work};
  color: ${props => props.theme.textColor}; padding: 10px 20px; border-radius: 30px;
  font-weight: bold; cursor: pointer; z-index: 1000; box-shadow: 0 4px 10px rgba(0,0,0,0.1);
  display: flex; align-items: center; gap: 8px;
  &:hover { transform: translateY(-2px); }
`;

function App() {
  const [mode, setMode] = useState(null);       
  const [timerData, setTimerData] = useState(null); 
  const [isLoading, setIsLoading] = useState(false);
  const [isSimpleMode, setIsSimpleMode] = useState(false);

  const handleSelectMode = (selectedMode) => {
    setMode(selectedMode);
  };

  const handleStartTimer = (data) => {
    setIsLoading(true);
    setTimeout(() => {
      setTimerData(data); 
      setIsLoading(false);
    }, 1500);
  };

  const handleBack = () => {
    setMode(null);
    setTimerData(null);
  };

  const handleSwitchMode = (currentMode) => {
    setIsLoading(true);
    const sequence = { work: 'break', break: 'calm', calm: 'work' };
    const defaultTimes = { work: 15, break: 5, calm: 5 }; 
    const nextMode = sequence[currentMode];

    setTimeout(() => {
        setMode(nextMode);
        setTimerData(defaultTimes[nextMode]);
        setIsLoading(false);
    }, 1500);
  };

  return (
    <ThemeProvider theme={isSimpleMode ? simpleTheme : vibrantTheme}>
      <ModeToggle onClick={() => setIsSimpleMode(!isSimpleMode)}>
        {isSimpleMode ? "🎨 Vibrant Mode" : "🌿 Simple Mode"}
      </ModeToggle>

      {isLoading ? (
        <LoadingContainer>
          <LoadingCard>
            <h2 style={{color: isSimpleMode ? '#1a202c' : '#4b4b7c', marginBottom: '20px'}}>
               {mode ? `Loading...` : "Setting up..."}
            </h2>
            <DotsWrapper>
              <Dot delay="0s" /><Dot delay="0.2s" /><Dot delay="0.4s" />
            </DotsWrapper>
          </LoadingCard>
        </LoadingContainer>
      ) : (
        <>
          {mode && timerData ? (
            <TimerPage
              mode={mode}
              data={timerData} 
              onBack={handleBack}
              onSwitchMode={handleSwitchMode} 
            />
          ) : mode ? (
            mode === 'work' ? (
              <TaskSetup 
                onStart={handleStartTimer}
                onBack={() => setMode(null)}
              />
            ) : (
              <TimeSelection 
                mode={mode} 
                onSelectTime={handleStartTimer} 
                onBack={() => setMode(null)} 
              />
            )
          ) : (
            <Home onSelectTimer={handleSelectMode} />
          )}
        </>
      )}
    </ThemeProvider>
  );
}

export default App;