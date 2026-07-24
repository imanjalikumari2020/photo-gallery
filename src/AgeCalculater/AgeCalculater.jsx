import { useState } from "react";
import './AgeCalculater.css'

function AgeCalculater() {
  const [dob, setDob] = useState("");
  const [age, setAge] = useState(null);

  const calculateAge = () => {
    if (!dob) return;

    const birthDate = new Date(dob);
    const today = new Date();

    let years = today.getFullYear() - birthDate.getFullYear();
    let months = today.getMonth() - birthDate.getMonth();
    let days = today.getDate() - birthDate.getDate();

    if (days < 0) {
      months--;
      days += 30;
    }

    if (months < 0) {
      years--;
      months += 12;
    }

    setAge({ years, months, days });
  };

  return (
    <div className="container">
      <div className="card">
        <h1>Age Calculator</h1>

        <input
          type="date"
          value={dob}
          onChange={(e) => setDob(e.target.value)}
        />

        <button onClick={calculateAge}>Calculate Age</button>

        {age && (
          <div className="result">
            <p>
              <span>{age.years}</span> Years{" "}
              <span>{age.months}</span> Months{" "}
              <span>{age.days}</span> Days
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export default AgeCalculater;