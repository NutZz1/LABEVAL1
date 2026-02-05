import { useState } from "react";
import styled from "styled-components";

const Container = styled.div`
  width: 100vw;
  min-height: 100vh;
  background: ${props => props.theme.background};
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
`;

const Card = styled.div`
  background: ${props => props.theme.cardBg};
  backdrop-filter: ${props => props.theme.backdropFilter};
  padding: 40px;
  border-radius: ${props => props.theme.borderRadius};
  box-shadow: ${props => props.theme.shadow};
  border: 1px solid rgba(0,0,0,0.1);
  width: 90%;
  max-width: 500px;
  text-align: center;
`;

const Title = styled.h2`
  color: ${props => props.theme.textColor};
  margin-bottom: 20px;
`;

const InputGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 15px;
  margin-bottom: 20px;
`;

const Input = styled.input`
  padding: 12px;
  border-radius: 10px;
  border: 2px solid ${props => props.theme.subTextColor};
  background: rgba(255,255,255,0.8);
  font-size: 16px;
  outline: none;

  &:focus {
    border-color: ${props => props.theme.colors.work};
  }
`;

const Row = styled.div`
  display: flex;
  gap: 10px;
`;

const TimeInput = styled(Input)`
  width: 90px;
  text-align: center;
`;

const AddButton = styled.button`
  background: ${props => props.theme.colors.work};
  color: white;
  border: none;
  border-radius: 10px;
  padding: 12px;
  font-weight: bold;
  cursor: pointer;

  &:hover {
    opacity: 0.9;
  }
`;

const TaskList = styled.ul`
  list-style: none;
  padding: 0;
  margin: 20px 0;
  max-height: 200px;
  overflow-y: auto;
  text-align: left;
`;

const TaskItem = styled.li`
  background: rgba(255,255,255,0.6);
  margin-bottom: 8px;
  padding: 10px 14px;
  border-radius: 10px;
  display: flex;
  justify-content: space-between;
  color: ${props => props.theme.textColor};
  font-size: 14px;
`;

const StartButton = styled.button`
  background: ${props => props.theme.colors.break};
  color: white;
  border: none;
  padding: 15px 40px;
  border-radius: 50px;
  font-size: 18px;
  font-weight: bold;
  cursor: pointer;
  width: 100%;
  box-shadow: 0 5px 15px rgba(0,0,0,0.1);

  &:disabled {
    background: #cbd5e1;
    cursor: not-allowed;
  }

  &:hover:not(:disabled) {
    transform: translateY(-2px);
  }
`;

const BackButton = styled.button`
  margin-top: 20px;
  background: none;
  border: none;
  color: ${props => props.theme.subTextColor};
  cursor: pointer;
  text-decoration: underline;
`;

export default function TaskSetup({ onStart, onBack }) {
  const [mainTask, setMainTask] = useState("");
  const [subTasks, setSubTasks] = useState([]);

  const [subName, setSubName] = useState("");
  const [subTime, setSubTime] = useState("");

  const addSubTask = () => {
    const time = parseInt(subTime);
    if (!subName || isNaN(time) || time <= 0) return;

    setSubTasks(prev => [
      ...prev,
      {
        id: Date.now(),
        name: subName,
        time,
        completed: false
      }
    ]);

    setSubName("");
    setSubTime("");
  };

  const handleStart = () => {
    onStart({
      mainTask,
      subTasks
    });
  };
  //Input tasks
  return (
    <Container>
      <Card>
        <Title>Plan your Focus 📝</Title>

        <InputGroup>
          <Input
            placeholder="What is the main goal?"
            value={mainTask}
            onChange={(e) => setMainTask(e.target.value)}
          />

          <Row>
            <Input
              style={{ flex: 2 }}
              placeholder="Subtask name"
              value={subName}
              onChange={(e) => setSubName(e.target.value)}
            />

            <TimeInput
              type="number"
              placeholder="Min"
              min="0"
              step="1"
              value={subTime}
              onChange={(e) => {
                const value = Math.max(0, Number(e.target.value));
                setSubTime(value === 0 ? "" : value);
              }}
            />
          </Row>
          <AddButton onClick={addSubTask}>
            + Add Subtask
          </AddButton>
        </InputGroup>
        <TaskList>
          {subTasks.map((task, index) => (
            <TaskItem key={task.id}>
              <span>{index + 1}. {task.name}</span>
              <strong>{task.time} min</strong>
            </TaskItem>
          ))}
        </TaskList>

        <StartButton
          disabled={subTasks.length === 0}
          onClick={handleStart}
        >
          Start Focus Session
        </StartButton>
        <BackButton onClick={onBack}>
          Go Back
        </BackButton>
      </Card>
    </Container>
  );
}
