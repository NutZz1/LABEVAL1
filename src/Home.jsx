import styled from 'styled-components'
import brain from './Images/brain.png'
import coffee from './Images/coffee.png'
import star from './Images/star.png'
import hourglass from './Images/hourglass.png'

const Container = styled.div`
  width: 100vw;
  height: 100vh;
  background: ${props => props.theme.background};
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  position: relative;
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
`;

const HeaderCard = styled.div`
  width: 90%;
  max-width: 800px;
  background: ${props => props.theme.cardBg}; 
  backdrop-filter: ${props => props.theme.backdropFilter};
  border-radius: ${props => props.theme.borderRadius};
  box-shadow: ${props => props.theme.shadow};
  padding: 40px;
  text-align: center;
  margin-bottom: 50px;
  margin-top: 20px;
  border: 1px solid rgba(255, 255, 255, 0.4);
`;

const Title = styled.h1`
  font-size: 48px;
  color: ${props => props.theme.textColor};
  margin: 0 0 15px 0;
  font-weight: 800;
  letter-spacing: -1px;
`;

const Subtitle = styled.p`
  font-size: 20px;
  color: ${props => props.theme.subTextColor};
  margin: 0;
  line-height: 1.5;
`;

const SubtitleRow = styled.div` display: flex; align-items: center; justify-content: center; gap: 10px; `;
const HeaderIcon = styled.img` width: 60px; height: 60px; object-fit: contain; `;
const TimerRow = styled.div` display: flex; gap: 30px; justify-content: center; flex-wrap: wrap; width: 100%; max-width: 1200px; `;

const Card = styled.div`
  width: 280px; 
  height: 340px; 
  background: ${props => props.theme.cardBg};
  backdrop-filter: ${props => props.theme.backdropFilter};
  border-radius: ${props => props.theme.borderRadius};
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 20px;
  box-shadow: 0 10px 20px rgba(0,0,0,0.05);
  border: 2px solid ${props => props.theme.mode === 'simple' ? '#e2e8f0' : 'white'};
  transition: all 0.3s ease;
  cursor: pointer;

  &:hover {
    transform: translateY(-10px);
    box-shadow: 0 20px 40px rgba(0,0,0,0.12);
    border-color: ${props => props.theme.colors[props.type]};
  }
`;

const Icon = styled.img` width: 130px; height: 130px; object-fit: contain; margin-bottom: 25px; filter: drop-shadow(0 8px 16px rgba(0,0,0,0.1)); `;

const CardTitle = styled.h2`
  color: ${props => props.theme.textColor};
  margin: 0 0 5px 0;
  font-size: 24px;
`;

const CardSubtitle = styled.p`
  color: ${props => props.theme.subTextColor};
  margin: 0 0 25px 0;
  font-size: 16px;
  font-weight: 500;
`;

const Button = styled.button`
  border: none;
  padding: 14px 40px;
  border-radius: 50px;
  background: ${props => props.theme.colors[props.type]};
  color: ${props => props.theme.colors.buttonText};
  font-size: 16px;
  font-weight: bold;
  cursor: pointer;
  transition: opacity 0.2s;
  box-shadow: 0 4px 6px rgba(0,0,0,0.1);

  &:hover { opacity: 0.9; transform: scale(1.05); }
`;

//Main Page

function Home({ onSelectTimer }) {
  return (
    <Container>
      <HeaderCard>
        <Title>Visual Break & Regulation Timer</Title>
        <SubtitleRow>
            <Subtitle>Helps kids understand time, take breaks, and stay calm.</Subtitle>
            <HeaderIcon src={hourglass} alt="Hourglass" />
        </SubtitleRow>
      </HeaderCard>

      <TimerRow>
        <Card type="work" onClick={() => onSelectTimer("work")}>
            <Icon src={brain} alt="Work Timer" />
            <CardTitle>Work Timer</CardTitle>
            <CardSubtitle>Focus time</CardSubtitle>
            <Button type="work">Start</Button>
        </Card>

        <Card type="break" onClick={() => onSelectTimer("break")}>
            <Icon src={coffee} alt="Break Timer" />
            <CardTitle>Break Timer</CardTitle>
            <CardSubtitle>Rest time</CardSubtitle>
            <Button type="break">Start</Button>
        </Card>

        <Card type="calm" onClick={() => onSelectTimer("calm")}>
            <Icon src={star} alt="Calm Timer" />
            <CardTitle>Calm Timer</CardTitle>
            <CardSubtitle>Relax time</CardSubtitle>
            <Button type="calm">Start</Button>
        </Card>
      </TimerRow>
    </Container>
  );
}

export default Home;