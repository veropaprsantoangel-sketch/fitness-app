import { useEffect, useState } from "react";
import WeightTracker from "./WeightTracker";
import WeightChart from "./WeightChart";

export default function Stats() {
  const [history, setHistory] = useState([]);

  useEffect(() => {
    const saved = localStorage.getItem("weight-history");
    if (saved) setHistory(JSON.parse(saved));
  }, []);

  return (
    <>
      <WeightTracker />
      <WeightChart data={history} />
    </>
  );
}
