import React, { useState } from "react";
import styled from "styled-components";
import { FaCheck } from "react-icons/fa";
import { MdDelete } from "react-icons/md";

const Add = () => {
  const [inputval, setInputval] = useState("");
  const [task, setTask] = useState([]);
  const [checkedTasks, setCheckedTasks] = useState({});

  const handleClick = () => {
   if(inputval === ""){
    alert(" !!Please Enter a Specific Task!!")
    return
   }
    if (task.includes(inputval)) {
      setInputval("");
      return;
    }
    setTask((prev) => [...prev, inputval]);
    setInputval("");
  };

  const toggleCheck = (index) => {
    setCheckedTasks((prev) => ({
      ...prev,
      [index]: !prev[index],
    }));
  };

  const removeTask = (index) => {
    setTask(task.filter((_, i) => i !== index));
  };

  return (
    <>
      <Maincontainer>
        <Container>
          <input
            type="text"
            placeholder="input here"
            value={inputval}
            onChange={(e) => setInputval(e.target.value)}
          />
          <button onClick={handleClick}>Add Task</button>
        </Container>
        <ListContainer>
          <ul>
            {task.map((value, index) => {
              return (
                <li key={index}>
                  <p className={checkedTasks[index] ? "checked" : "unchecked"}>
                    {value}
                  </p>
                  <div className="icons">
                    <FaCheck onClick={() => toggleCheck(index)} />
                    <MdDelete onClick={() => removeTask(index)} />
                  </div>
                </li>
              );
            })}
          </ul>
        </ListContainer>
      </Maincontainer>
    </>
  );
};

export default Add;

const Maincontainer = styled.div`
  width: 100%;
  height: 100vh;
  background-color: black;
  display: flex;
  gap: 20px;
  padding: 20px;
  box-sizing: border-box;
  @media (max-width: 768px) {
    flex-direction: column;
    height: 100vh;
  }
`;

const Container = styled.div`
  flex: 1;
  height: 100%;
  background-color: #909073;
  color: black;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  padding: 20px;
  box-sizing: border-box;
  @media (max-width: 768px) {
    height: auto;
    padding: 10px;
  }

  input {
    width: 80%;
    padding: 0.5rem;
    border-radius: 5px;
    background-color: #330133;
    border: none;
    color: white;
  }

  button {
    width: 50%;
    padding: 0.5rem;
    border-radius: 5px;
    background-color: #ff007f;
    color: white;
    cursor: pointer;
    border: none;
  }
`;

const ListContainer = styled.div`
  flex: 1;
  height: 100%;
  background-color: #a58e61;
  color: white;
  padding: 20px;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  gap: 10px;

  .unchecked {
    background-color: whitesmoke;
    color: black;
    border: 2px solid black;
    width: 70%;
    height: 4vh;
    border-radius: 5px;
    font-size: 1.25rem;
    text-align: center;
    text-decoration: none;
  }

  .checked {
    background-color: whitesmoke;
    color: black;
    border: 2px solid black;
    width: 70%;
    height: 4vh;
    border-radius: 5px;
    font-size: 1.25rem;
    text-align: center;
    text-decoration: line-through;
    color: red;
  }

  li {
    display: flex;
    align-items: center;
    justify-content: space-between;
    width: 100%;

    .icons {
      display: flex;
      align-items: center;
      gap: 10px;
      padding-left: 1rem;
      font-size: 2rem;
      cursor: pointer;
    }
  }
`;
