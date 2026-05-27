/**
 * PSQI Scoring Logic
 * Calculates the 7 component scores and the global PSQI score.
 */

export const calculatePSQI = (data) => {
  // Component 1: Subjective Sleep Quality (Question 6)
  const comp1 = parseInt(data.q6);

  // Component 2: Sleep Latency
  // Score for Q2 (minutes to fall asleep)
  const q2m = parseInt(data.q2);
  let q2Score = 0;
  if (q2m < 15) q2Score = 0;
  else if (q2m <= 30) q2Score = 1;
  else if (q2m <= 60) q2Score = 2;
  else q2Score = 3;

  const q5aScore = parseInt(data.q5a);
  const comp2Raw = q2Score + q5aScore;
  let comp2 = 0;
  if (comp2Raw === 0) comp2 = 0;
  else if (comp2Raw <= 2) comp2 = 1;
  else if (comp2Raw <= 4) comp2 = 2;
  else comp2 = 3;

  // Component 3: Sleep Duration (Question 4)
  const q4h = parseFloat(data.q4);
  let comp3 = 0;
  if (q4h >= 7) comp3 = 0;
  else if (q4h >= 6) comp3 = 1;
  else if (q4h >= 5) comp3 = 2;
  else comp3 = 3;

  // Component 4: Sleep Efficiency
  // Hours slept / hours in bed * 100
  // Hours in bed = Time woke up (Q3) - Time went to bed (Q1)
  const { q1, q3, q4 } = data;
  const parseTime = (timeStr) => {
    const [hours, minutes] = timeStr.split(':').map(Number);
    return hours * 60 + minutes;
  };

  const bedtimeMin = parseTime(q1);
  const wakeTimeMin = parseTime(q3);
  let diffMin = wakeTimeMin - bedtimeMin;
  if (diffMin < 0) diffMin += 1440; // Correction for past midnight

  const hoursInBed = diffMin / 60;
  const efficiency = (parseFloat(q4) / hoursInBed) * 100;
  let comp4 = 0;
  if (efficiency >= 85) comp4 = 0;
  else if (efficiency >= 75) comp4 = 1;
  else if (efficiency >= 65) comp4 = 2;
  else comp4 = 3;

  // Component 5: Sleep Disturbances
  // Sum of Q5b through Q5j
  const q5Keys = ['q5b', 'q5c', 'q5d', 'q5e', 'q5f', 'q5g', 'q5h', 'q5i', 'q5j'];
  const q5Sum = q5Keys.reduce((sum, key) => sum + parseInt(data[key]), 0);
  let comp5 = 0;
  if (q5Sum === 0) comp5 = 0;
  else if (q5Sum <= 9) comp5 = 1;
  else if (q5Sum <= 18) comp5 = 2;
  else comp5 = 3;

  // Component 6: Use of Sleep Medication (Question 7)
  const comp6 = parseInt(data.q7);

  // Component 7: Daytime Dysfunction (Question 8 + Question 9)
  const q8Score = parseInt(data.q8);
  const q9Score = parseInt(data.q9);
  const comp7Raw = q8Score + q9Score;
  let comp7 = 0;
  if (comp7Raw === 0) comp7 = 0;
  else if (comp7Raw <= 2) comp7 = 1;
  else if (comp7Raw <= 4) comp7 = 2;
  else comp7 = 3;

  const totalScore = comp1 + comp2 + comp3 + comp4 + comp5 + comp6 + comp7;

  return {
    totalScore,
    status: totalScore < 5 ? "Good Sleep Quality" : "Poor Sleep Quality",
    components: {
      sleepQuality: comp1,
      sleepLatency: comp2,
      sleepDuration: comp3,
      sleepEfficiency: comp4,
      sleepDisturbance: comp5,
      sleepMedication: comp6,
      dayDysfunction: comp7
    },
    interpretation: totalScore < 5 
      ? "Your score indicates good sleep quality. Keep up your sleep hygiene!"
      : "Your score indicates poor sleep quality. You might want to consult a healthcare professional."
  };
};
