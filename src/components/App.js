
import React, { useState } from "react";
import "./App.css";

function App() {
  const [name1, setName1] = useState("");
  const [name2, setName2] = useState("");
  const [answer, setAnswer] = useState("");

  const calculateRelationship = () => {
    if (name1.trim() === "" || name2.trim() === "") {
      setAnswer("Please Enter valid input");
      return;
    }

    let arr1 = name1.split("");
    let arr2 = name2.split("");

    // Remove common characters, respecting occurrences.
    for (let i = 0; i < arr1.length; i++) {
      const index = arr2.indexOf(arr1[i]);

      if (index !== -1) {
        arr1.splice(i, 1);
        arr2.splice(index, 1);
        i--;
      }
    }

    // Calculate remaining character count.
    const count = arr1.length + arr2.length;

    const relationships = {
      0: "Siblings",
      1: "Friends",
      2: "Love",
      3: "Affection",
      4: "Marriage",
      5: "Enemy"
    };

    const result = count % 6;

    setAnswer(relationships[result]);
  };

  const clearForm = () => {
    setName1("");
    setName2("");
    setAnswer("");
  };

  return (
    <div className="App">

      <input
        type="text"
        data-testid="input1"
        name="name1"
        placeholder="Enter first name"
        value={name1}
        onChange={(e) => setName1(e.target.value)}
      />

      <input
        type="text"
        data-testid="input2"
        name="name2"
        placeholder="Enter second name"
        value={name2}
        onChange={(e) => setName2(e.target.value)}
      />

      <button
        data-testid="calculate_relationship"
        name="calculate_relationship"
        onClick={calculateRelationship}
      >
        Calculate Relationship Future
      </button>

      <button
        data-testid="clear"
        name="clear"
        onClick={clearForm}
      >
        Clear
      </button>

      <h3 data-testid="answer">{answer}</h3>

    </div>
  );
}

export default App;
