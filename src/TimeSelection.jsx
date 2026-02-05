import styled from 'styled-components';

const Container = styled.div`
  width: 100vw;
  height: 100vh;
  background: ${props => props.theme.background};
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
`;

const Card = styled.div`
  background: ${props => props.theme.cardBg};
  backdrop-filter: ${props => props.theme.backdropFilter};
  padding: 40px 60px;
  border-radius: ${props => props.theme.borderRadius};
  text-align: center;
  box-shadow: ${props => props.theme.shadow};
  border: 1px solid rgba(0,0,0,0.1);
`;

const Title = styled.h2`
  color: ${props => props.theme.textColor};
  font-size: 32px;
  margin-bottom: 30px;
`;

const ButtonGrid = styled.div`
  display: flex;
  gap: 20px;
  justify-content: center;
`;

const TimeButton = styled.button`
  width: 100px;
  height: 100px;
  border-radius: 50%;
  border: none;
  background: ${props => props.theme.colors[props.mode] || props.theme.colors.work};
  color: ${props => props.theme.colors.buttonText};
  font-size: 24px;
  font-weight: bold;
  cursor: pointer;
  transition: all 0.2s;
  box-shadow: 0 5px 15px rgba(0,0,0,0.1);

  &:hover {
    transform: scale(1.1);
    opacity: 0.9;
  }
`;

const BackButton = styled.button`
  margin-top: 30px;
  background: transparent;
  border: 2px solid ${props => props.theme.subTextColor};
  padding: 10px 20px;
  border-radius: 20px;
  color: ${props => props.theme.subTextColor};
  font-weight: bold;
  cursor: pointer;
  &:hover {
    background: rgba(0,0,0,0.05);
  }
`;

//Timer selection

export default function TimeSelection({ mode, onSelectTime, onBack }) {
  const options = [5, 10, 15];

  return (
    <Container>
      <Card>
        <Title>How long needed?</Title>
        <ButtonGrid>
          {options.map((min) => (
            <TimeButton key={min} mode={mode} onClick={() => onSelectTime(min)}>
              {min}<br/><span style={{fontSize:'14px'}}>min</span>
            </TimeButton>
          ))}
        </ButtonGrid>
        <BackButton onClick={onBack}>Go Back</BackButton>
      </Card>
    </Container>
  );
}