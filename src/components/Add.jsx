import React, { useState } from "react";
import styled, { keyframes } from "styled-components";
import { FaCheck, FaPlus } from "react-icons/fa";
import { MdDelete } from "react-icons/md";
import Date from "./CurrDate";

const Add = () => {
  const [inputval, setInputval] = useState("");
  const todoKey = "todo";
  const [task, setTask] = useState(() => {
    const rawData = localStorage.getItem(todoKey);
    if (!rawData) return [];
    return JSON.parse(rawData);
  });
  const [checkedTasks, setCheckedTasks] = useState({});

  const handleClick = () => {
    if (inputval.trim() === "") {
      alert("Please enter a specific task!");
      return;
    }
    if (task.includes(inputval)) {
      setInputval("");
      return;
    }
    setTask((prev) => [...prev, inputval]);
    setInputval("");
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleClick();
    }
  };

  // Save to localStorage when tasks change
  React.useEffect(() => {
    localStorage.setItem(todoKey, JSON.stringify(task));
  }, [task]);

  const toggleCheck = (index) => {
    setCheckedTasks((prev) => ({
      ...prev,
      [index]: !prev[index],
    }));
  };

  const removeTask = (index) => {
    setTask((prev) => prev.filter((_, i) => i !== index));
    setCheckedTasks((prev) => {
      const updated = { ...prev };
      delete updated[index];
      // Reindex remaining checked tasks
      const newUpdated = {};
      Object.keys(updated).forEach(key => {
        const numKey = parseInt(key);
        if (numKey > index) {
          newUpdated[numKey - 1] = updated[key];
        } else if (numKey < index) {
          newUpdated[numKey] = updated[key];
        }
      });
      return newUpdated;
    });
  };

  return (
    <Maincontainer>
      <ContentWrapper>
        <TopSection>
          <StyledDate>
            <Date />
          </StyledDate>
          <InputCard>
            <StyledInput
              type="text"
              placeholder="Type your next task…"
              value={inputval}
              onChange={(e) => setInputval(e.target.value)}
              onKeyPress={handleKeyPress}
            />
            <StyledButton onClick={handleClick}>
              <FaPlus />
              <span>Add Task</span>
            </StyledButton>
          </InputCard>
        </TopSection>

        <BottomSection>
          <ListContainer>
            <ListTitle>Your Tasks ({task.length})</ListTitle>
            <TaskList>
              {task.length === 0 ? (
                <EmptyState>
                  <EmptyIcon>📝</EmptyIcon>
                  <EmptyMsg>No tasks yet. Add your first task!</EmptyMsg>
                </EmptyState>
              ) : (
                task.map((value, index) => (
                  <TaskCard key={`${value}-${index}`} checked={checkedTasks[index]}>
                    <TaskContent>
                      <TaskText checked={checkedTasks[index]}>{value}</TaskText>
                      <ActionIcons>
                        <IconCheck
                          checked={checkedTasks[index]}
                          title="Mark Done"
                          onClick={() => toggleCheck(index)}
                        >
                          <FaCheck />
                        </IconCheck>
                        <IconDelete 
                          title="Delete" 
                          onClick={() => removeTask(index)}
                        >
                          <MdDelete />
                        </IconDelete>
                      </ActionIcons>
                    </TaskContent>
                  </TaskCard>
                ))
              )}
            </TaskList>
          </ListContainer>
        </BottomSection>
      </ContentWrapper>
    </Maincontainer>
  );
};

export default Add;

// --------- Animations ---------
const fadeInUp = keyframes`
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

const fadeInDown = keyframes`
  from {
    opacity: 0;
    transform: translateY(-30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

const bounceIn = keyframes`
  0% {
    opacity: 0;
    transform: scale(0.3);
  }
  50% {
    transform: scale(1.05);
  }
  70% {
    transform: scale(0.9);
  }
  100% {
    opacity: 1;
    transform: scale(1);
  }
`;

const pulse = keyframes`
  0% {
    transform: scale(1);
  }
  50% {
    transform: scale(1.05);
  }
  100% {
    transform: scale(1);
  }
`;

const shake = keyframes`
  0%, 100% { transform: translateX(0); }
  10%, 30%, 50%, 70%, 90% { transform: translateX(-2px); }
  20%, 40%, 60%, 80% { transform: translateX(2px); }
`;

// --------- Styled Components ---------
const Maincontainer = styled.div`
  min-height: 100vh;
  background: linear-gradient(120deg, #232526 0%, #414345 100%);
  padding: 20px;
  box-sizing: border-box;
  
  @media (max-width: 768px) {
    padding: 16px;
  }
  
  @media (max-width: 480px) {
    padding: 12px;
  }
`;

const ContentWrapper = styled.div`
  max-width: 800px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 32px;
  
  @media (max-width: 768px) {
    gap: 24px;
  }
  
  @media (max-width: 480px) {
    gap: 20px;
  }
`;

const TopSection = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  animation: ${fadeInDown} 0.6s ease-out;
`;

const BottomSection = styled.div`
  animation: ${fadeInUp} 0.6s ease-out 0.2s both;
`;

const StyledDate = styled.div`
  color: #fff;
  opacity: 0.9;
  font-size: clamp(1rem, 2.5vw, 1.2rem);
  margin-bottom: 32px;
  text-align: center;
  font-weight: 300;
  letter-spacing: 1px;
  
  @media (max-width: 480px) {
    margin-bottom: 24px;
  }
`;

const InputCard = styled.div`
  background: rgba(255,255,255,0.08);
  backdrop-filter: blur(10px);
  box-shadow: 
    0 8px 32px 0 rgba(16, 30, 54, 0.15),
    0 2px 16px 0 rgba(255, 255, 255, 0.05) inset;
  padding: clamp(24px, 4vw, 32px);
  border-radius: 20px;
  border: 1px solid rgba(255, 255, 255, 0.1);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 20px;
  width: 100%;
  max-width: 500px;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: 
      0 12px 40px 0 rgba(16, 30, 54, 0.2),
      0 2px 16px 0 rgba(255, 255, 255, 0.08) inset;
  }
  
  @media (max-width: 768px) {
    max-width: 100%;
    padding: 24px;
  }
  
  @media (max-width: 480px) {
    padding: 20px;
    gap: 16px;
  }
`;

const StyledInput = styled.input`
  width: 100%;
  padding: 16px 20px;
  border-radius: 12px;
  border: 2px solid transparent;
  background: rgba(255, 255, 255, 0.95);
  color: #2c2c2c;
  font-size: clamp(1rem, 2.5vw, 1.1rem);
  outline: none;
  transition: all 0.3s ease;
  box-shadow: 0 4px 12px 0 rgba(0,0,0,0.1);
  
  &:focus {
    border-color: #00c6ff;
    box-shadow: 
      0 0 0 4px rgba(0, 198, 255, 0.2),
      0 4px 12px 0 rgba(0,0,0,0.15);
    transform: translateY(-1px);
  }
  
  &::placeholder {
    color: #999;
  }
  
  @media (max-width: 480px) {
    padding: 14px 16px;
  }
`;

const StyledButton = styled.button`
  padding: 14px 28px;
  background: linear-gradient(135deg, #00c6ff 0%, #0072ff 100%);
  border: none;
  color: #fff;
  border-radius: 12px;
  font-weight: 600;
  font-size: clamp(0.9rem, 2.5vw, 1rem);
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 6px 20px 0 rgba(0,127,255,0.3);
  display: flex;
  align-items: center;
  gap: 8px;
  position: relative;
  overflow: hidden;

  &:before {
    content: '';
    position: absolute;
    top: 0;
    left: -100%;
    width: 100%;
    height: 100%;
    background: linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent);
    transition: left 0.5s;
  }

  &:hover {
    background: linear-gradient(135deg, #ff007f 0%, #7327bc 100%);
    transform: translateY(-2px) scale(1.02);
    box-shadow: 0 8px 25px 0 rgba(255,0,127,0.4);
    
    &:before {
      left: 100%;
    }
  }

  &:active {
    transform: translateY(0) scale(0.98);
  }
  
  @media (max-width: 768px) {
    padding: 14px 32px;
    width: auto;
    min-width: 140px;
    justify-content: center;
  }
  
  @media (max-width: 480px) {
    padding: 12px 24px;
    width: 100%;
  }
`;

const ListContainer = styled.div`
  background: rgba(40, 40, 40, 0.95);
  backdrop-filter: blur(10px);
  padding: clamp(24px, 4vw, 32px);
  border-radius: 20px;
  border: 1px solid rgba(255, 255, 255, 0.1);
  box-shadow: 
    0 16px 40px 0 rgba(0, 0, 0, 0.2),
    0 2px 16px 0 rgba(255, 255, 255, 0.05) inset;
  width: 100%;
`;

const ListTitle = styled.h2`
  margin: 0 0 24px 0;
  color: #ffe484;
  letter-spacing: 1px;
  font-size: clamp(1.1rem, 3vw, 1.4rem);
  text-align: center;
  font-weight: 600;
`;

const TaskList = styled.ul`
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

const EmptyState = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 40px 20px;
  animation: ${bounceIn} 0.6s ease-out;
`;

const EmptyIcon = styled.div`
  font-size: 3rem;
  margin-bottom: 16px;
  animation: ${pulse} 2s infinite;
`;

const EmptyMsg = styled.div`
  color: #d3d3d3;
  font-style: italic;
  font-size: clamp(1rem, 2.5vw, 1.2rem);
  text-align: center;
  line-height: 1.5;
`;

const TaskCard = styled.li`
  background: ${({ checked }) => 
    checked 
      ? 'linear-gradient(135deg, rgba(254, 88, 121, 0.1), rgba(40, 32, 40, 0.9))' 
      : 'linear-gradient(135deg, rgba(255, 255, 255, 0.95), rgba(240, 248, 255, 0.9))'
  };
  border: 2px solid ${({ checked }) => (checked ? '#fe5879' : '#acefff')};
  border-radius: 16px;
  box-shadow: 0 6px 20px 0 rgba(0,0,0,0.1);
  transition: all 0.3s ease;
  animation: ${fadeInUp} 0.5s ease-out;
  overflow: hidden;
  position: relative;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 25px 0 rgba(0,0,0,0.15);
  }

  &:active {
    animation: ${shake} 0.5s ease-in-out;
  }
`;

const TaskContent = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px 20px;
  gap: 12px;
  
  @media (max-width: 480px) {
    padding: 14px 16px;
    flex-direction: column;
    align-items: stretch;
    gap: 12px;
  }
`;

const TaskText = styled.p`
  flex: 1;
  font-size: clamp(1rem, 2.5vw, 1.1rem);
  margin: 0;
  line-height: 1.4;
  text-decoration: ${({ checked }) => (checked ? "line-through" : "none")};
  color: ${({ checked }) => (checked ? '#fe5879' : '#333')};
  word-break: break-word;
  transition: all 0.3s ease;
  
  @media (max-width: 480px) {
    margin-bottom: ${({ checked }) => checked ? '8px' : '0'};
  }
`;

const ActionIcons = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  
  @media (max-width: 480px) {
    justify-content: center;
    gap: 20px;
  }
`;

const IconCheck = styled.span`
  color: ${({ checked }) => (checked ? '#31e677' : '#bdbdbd')};
  font-size: clamp(1.2rem, 3vw, 1.4rem);
  cursor: pointer;
  padding: 8px;
  border-radius: 50%;
  transition: all 0.2s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  
  &:hover {
    color: #40d353;
    background: rgba(64, 211, 83, 0.1);
    transform: scale(1.1);
  }
  
  &:active {
    transform: scale(0.95);
  }
`;

const IconDelete = styled.span`
  color: #fe5879;
  font-size: clamp(1.2rem, 3vw, 1.4rem);
  cursor: pointer;
  padding: 8px;
  border-radius: 50%;
  transition: all 0.2s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  
  &:hover {
    color: #fa5555;
    background: rgba(254, 88, 121, 0.1);
    transform: scale(1.1);
  }
  
  &:active {
    transform: scale(0.95);
  }
`;
