import React from "react";

// Maps for icon color
const colorMap = {
  "Wedding Photography": "#fc4667",   // heart icon: red
  "Corporate Events": "#3B82F6",      // building icon: blue
  "Cinematic Videography": "#8946fd", // video icon: purple
  "Drone Coverage": "#00bf72",        // plane icon: green
  "Event Photography": "#ff7e5f",     // image icon: orange
  "Portrait Sessions": "#22c1c3",     // user icon: cyan
};

const Card = ({
  Icon,
  title,
  desc,
  features,
  isActive,
  onMouseEnter,
  onMouseLeave,
}) => {
  const activeColor = colorMap[title] || "#222";

  return (
    <div
      className="relative"
      style={{
        borderRadius: 22,
        transition: "all .36s cubic-bezier(.63,.03,.23,.98)",
        background: "#fff",
        boxShadow: isActive
          ? "0 12px 40px 0 rgba(100,60,195,0.11),0 1.5px 6px rgba(0,0,0,0.09)"
          : "0 5px 32px rgba(70,70,100,0.09), 0 1.5px 6px rgba(0,0,0,0.03)",
        transform: isActive ? "translateY(-5px) scale(1.04)" : "none",
      }}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
    >
      <div className="p-8 pb-6 flex flex-col items-start" style={{fontFamily: "'Poppins',sans-serif"}}>
        {/* Icon with solid background */}
        <div
          className="mb-7 flex items-center justify-center rounded-xl"
          style={{
            width: 56,
            height: 56,
            background: activeColor,
            transition: "background .35s cubic-bezier(.63,.03,.23,.98)",
          }}
        >
          <Icon size={28} className="text-white" />
        </div>
        <div>
          {/* Heading becomes icon color on hover */}
          <h3
            style={{
              fontWeight: 700,
              fontSize: 25,
              color: isActive ? activeColor : "#222",
              marginBottom: 16,
              letterSpacing: 0,
              transition: "color .35s",
              fontFamily: "'Poppins',sans-serif",
              display: "block",
            }}
          >
            {title}
          </h3>
          <p style={{
            color: "#3b3b3b",
            fontWeight: 400,
            fontSize: 18,
            marginBottom: 22,
            lineHeight: "1.7",
            letterSpacing: 0,
            fontFamily: "'Poppins',sans-serif",
          }}>
            {desc}
          </p>
          <ul className="mb-2" style={{fontFamily: "'Poppins',sans-serif"}}>
            {features.map((item, idx) => (
              <li key={idx}
                  className="flex items-center"
                  style={{
                    color: "#444",
                    fontSize: 17,
                    fontWeight: 500,
                    marginBottom: 14,
                    letterSpacing: 0,
                  }}>
                <span className="mr-2 flex items-center justify-center"
                      style={{
                        minWidth: 26, minHeight: 26,
                        background: "#e6ffea",
                        borderRadius: 64,
                      }}>
                  <svg width={21} height={21} viewBox="0 0 20 20" fill="none">
                    <path d="M5.5 11.5l3 3 6-6.5"
                          stroke="#00c76a"
                          strokeWidth={2.6}
                          strokeLinecap="round"
                          strokeLinejoin="round"
                    />
                  </svg>
                </span>
                <span className="text-[#3b3b3b] font-normal">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
      {/* Solid colored underline on hover (icon color) */}
      <span
        className="absolute left-0 bottom-0 rounded-b-2xl"
        style={{
          height: "7px",
          width: isActive ? "100%" : 0,
          background: isActive ? activeColor : "transparent",
          transition: "all .35s cubic-bezier(.63,.03,.23,.98)",
          zIndex: 9,
          display: "block",
        }}
      />
    </div>
  );
};

export default Card;
