import React from "react";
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
`;

const Title = styled.h2`
  color: ${props => props.theme.textColor};
  margin-bottom: 20px;
  text-align: center;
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
  font-size: 16px;
`;

const Select = styled.select`
  padding: 12px;
  border-radius: 10px;
  border: 2px solid ${props => props.theme.subTextColor};
  font-size: 16px;
`;

const TextArea = styled.textarea`
  padding: 12px;
  border-radius: 10px;
  border: 2px solid ${props => props.theme.subTextColor};
  font-size: 16px;
  resize: none;
`;

const Row = styled.div`
  display: flex;
  gap: 10px;
`;

const TimeInput = styled(Input)`
  width: 90px;
  text-align: center;
`;

const Button = styled.button`
  background: ${props => props.theme.colors.work};
  color: white;
  border: none;
  padding: 12px;
  border-radius: 10px;
  font-weight: bold;
  cursor: pointer;

  &:hover {
    opacity: 0.9;
  }
`;

const StartButton = styled.button`
  background: ${props => props.theme.colors.break};
  color: white;
  border: none;
  padding: 15px;
  border-radius: 50px;
  font-size: 18px;
  font-weight: bold;
  cursor: pointer;
  width: 100%;
`;

const TaskList = styled.ul`
  list-style: none;
  padding: 0;
  margin: 20px 0;
`;

const TaskItem = styled.li`
  background: rgba(255,255,255,0.6);
  margin-bottom: 8px;
  padding: 10px 14px;
  border-radius: 10px;
  display: flex;
  justify-content: space-between;
`;

const BackButton = styled.button`
  margin-top: 15px;
  background: none;
  border: none;
  color: ${props => props.theme.subTextColor};
  cursor: pointer;
  text-decoration: underline;
  width: 100%;
`;

class TaskSetupClass extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      mainTask: "",
      difficulty: "",
      notes: "",
      subName: "",
      subTime: "",
      subTasks: []
    };
  }

  handleChange = (e) => {
    this.setState({ [e.target.name]: e.target.value });
  };

  addSubTask = () => {
    const { subName, subTime, subTasks } = this.state;
    const time = parseInt(subTime);

    if (!subName || isNaN(time) || time <= 0) return;

    this.setState({
      subTasks: [
        ...subTasks,
        {
          id: Date.now(),
          name: subName,
          time,
            completed: false
          }
        ],
      subName: "",
      subTime: ""
    });
  };

  handleSubmit = (e) => {
    e.preventDefault();
    const { mainTask, difficulty, subTasks, notes } = this.state;

    if (!mainTask || !difficulty || subTasks.length === 0) return;

    this.props.onStart({
      mainTask,
      difficulty,
      notes,
      subTasks
    });
  };

  render() {
    const { onBack } = this.props;
    const { mainTask, difficulty, notes, subName, subTime, subTasks } = this.state;

    return (
      <Container>
        <Card>
          <form onSubmit={this.handleSubmit}>
            <Title>Plan your Focus 📝</Title>

            <InputGroup>
              <Input
                name="mainTask"
                placeholder="Main focus goal"
                value={mainTask}
                onChange={this.handleChange}
                required
              />

              <Select
                name="difficulty"
                value={difficulty}
                onChange={this.handleChange}
                required
              >
                <option value="">Select difficulty</option>
                <option value="easy">Easy</option>
                <option value="medium">Medium</option>
                <option value="hard">Hard</option>
              </Select>

              <Row>
                <Input
                  name="subName"
                  placeholder="Subtask name"
                  value={subName}
                  onChange={this.handleChange}
                />

                <TimeInput
                  name="subTime"
                  type="number"
                  placeholder="Min"
                  min="1"
                  value={subTime}
                  onChange={this.handleChange}
                />
              </Row>

              <Button type="button" onClick={this.addSubTask}>
                + Add Subtask
              </Button>

              <TextArea
                name="notes"
                rows="3"
                placeholder="Notes for this session (optional)"
                value={notes}
                onChange={this.handleChange}
              />
            </InputGroup>

            <TaskList>
              {subTasks.map((task, index) => (
                <TaskItem key={task.id}>
                  <span>{index + 1}. {task.name}</span>
                  <strong>{task.time} min</strong>
                </TaskItem>
              ))}
            </TaskList>

            <StartButton type="submit">
              Start Focus Session
            </StartButton>

            <BackButton type="button" onClick={onBack}>
              Go Back
            </BackButton>
          </form>
        </Card>
      </Container>
    );
  }
}

export default TaskSetupClass;
