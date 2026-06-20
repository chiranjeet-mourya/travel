import React from "react";
import CountUpModule from "react-countup";

import { useInView } from "react-intersection-observer";

const StatsCounter = () => {
  const CountUp = CountUpModule.default || CountUpModule;
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.3,
  });


  const stats = [
    {
      number: 50,
      suffix: "+",
      title: "Countries",
    },
    {
      number: 10000,
      suffix: "+",
      title: "Happy Travelers",
    },
    {
      number: 500,
      suffix: "+",
      title: "Tours",
    },
    {
      number: 4.9,
      suffix: "★",
      decimals: 1,
      title: "Average Rating",
    },
  ];

  return (
    <div ref={ref} className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-14">
      {stats.map((item, index) => (
        <div key={index} className="text-center">
          <h3 className="text-4xl font-black text-white">
            {inView && (
              <CountUp
                start={0}
                end={item.number}
                duration={3}
                decimals={item.decimals || 0}
                separator=","
              />
            )}
            {item.suffix}
          </h3>

          <p className="text-white/70 mt-2">{item.title}</p>
        </div>
      ))}
    </div>
  );
};

export default StatsCounter;
