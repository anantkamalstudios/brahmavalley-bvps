import React from "react";
import { useSettings } from "../../hooks/usePublicData";

const cards = [
  {
    bg: "bg-green-600",
    icon: (
      <svg className="w-10 h-10 mx-auto mb-3 text-white" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 3L1 9l4 2.18V17h2v-4.82L12 14l7-3.82V17h2v-5.82L23 9 12 3zm0 2.27L19.5 9 12 12.73 4.5 9 12 5.27zM5 15v2h14v-2H5z" />
      </svg>
    ),
    title: "Philosophy",
    desc: "We believe in nurturing the intellectual, emotional, and social growth of every child.",
    stage: "Foundation Stage",
    stageLabel: "Nursery to Class II",
  },
  {
    bg: "bg-yellow-500",
    icon: (
      <svg className="w-10 h-10 mx-auto mb-3 text-white" fill="currentColor" viewBox="0 0 24 24">
        <path d="M4 6h16v2H4zm0 5h16v2H4zm0 5h16v2H4z" />
      </svg>
    ),
    title: "Infrastructure",
    desc: "Spacious classrooms, activity zones, modern library, indoor play areas.",
    stage: "Preparatory Stage",
    stageLabel: "Class III to V",
  },
  {
    bg: "bg-blue-600",
    icon: (
      <svg className="w-10 h-10 mx-auto mb-3 text-white" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
      </svg>
    ),
    title: "Highly Educated Teachers",
    desc: "Our teachers focus on personalized learning to help students succeed.",
    stage: "Middle & Secondary Stage",
    stageLabel: "Class VI to X",
  },
];

function Banner() {
  const { data: settings } = useSettings();
  const bannerImage = settings?.home?.banner?.image || "/banners/b1.jpg";

  return (
    <div className="relative w-full">

      {/* Banner Image */}
      <img
        src={bannerImage}
        alt="Banner"
        className="w-full h-[420px] object-cover"
      />

      {/* Cards */}
      <div className="relative z-10 -mt-28 max-w-6xl mx-auto px-4 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-3 md:items-stretch gap-6">

          {cards.map((card, i) => (
            <div
              key={i}
              className="flex h-full min-h-0 w-full flex-col items-stretch"
            >
              {/* Colored Card — flex-1 equalizes height so tops & stage rows align */}
              <div
                className={`${card.bg} flex flex-1 flex-col text-center px-8 py-10 rounded-lg shadow-lg w-full hover:-translate-y-2 transition duration-300`}
              >
                {card.icon}

                <h3 className="text-lg font-bold mb-3">
                  {card.title}
                </h3>

                <p className="text-sm leading-relaxed flex-1">
                  {card.desc}
                </p>
              </div>

              {/* Stage Button */}
              <div className="bg-blue-900 text-white text-center py-3 px-6 rounded-md mt-4 w-full shrink-0">
                <p className="text-sm font-medium">
                  {card.stage}
                </p>
              </div>

              {/* Stage Label */}
              <p className="text-center text-sm font-bold text-gray-900 mt-2 shrink-0">
                {card.stageLabel}
              </p>

            </div>
          ))}

        </div>
      </div>

    </div>
  );
}

export default Banner;