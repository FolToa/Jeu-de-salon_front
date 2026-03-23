import { useState } from "react";

const RevealText = ({ text, revealed }: { text: string; revealed: boolean }) => {
  //const [isRevealed, setRevealed] = useState(revealed);
  return (
    <div style={{ 
      position: "relative", 
      display: "inline-block", 
      width: "200px", 
      height: "50px",
      justifyContent: "center",
      alignItems: "center",
      }} 
         onClick={() => setRevealed(true)}>
      <span style={{ fontSize: "22px" }}>{text}</span>
      <div style={{
        position: "absolute", inset: 0,
        background: "#7F77DD", borderRadius: 6,
        transform: revealed ? "scaleX(0)" : "scaleX(1)",
        transformOrigin: "left",
        transition: "transform 0.6s cubic-bezier(0.77, 0, 0.18, 1)"
      }} />
    </div>
  );
};

export default RevealText;