import React, { useState } from "react";
import { PlayCircle, PauseCircle, TvMinimal, Radio } from "lucide-react";

const SongPlayerWithSocial = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const YOUTUBE_ID = "Xcfj6Hexj9A";

  const togglePlay = () => setIsPlaying(!isPlaying);

  const items = [
    {
      icon: isPlaying ? (
        <PauseCircle size={22} className="text-green-600 z-10 relative" />
      ) : (
        <PlayCircle size={22} className="text-green-600 z-10 relative" />
      ),
      name: "AKNU Song",
      onClick: togglePlay,
    },
    {
      icon: (
        <Radio
          size={22}
          className="text-yellow-500 transition-transform duration-300 hover:rotate-12"
        />
      ),
      name: "Nannaya Vani",
      href: "/NannayaVani",
    },
    {
      icon: (
        <TvMinimal
          size={22}
          className="text-yellow-500 transition-transform duration-300 hover:rotate-12"
        />
      ),
      name: "AKNU YouTube",
      href: "https://www.youtube.com/channel/UCWk6lIyf9JGKx84fZCWmDyQ",
    },
  ];

  return (
    <div className="flex flex-col sm:flex-row sm:items-center sm:gap-8">
      {items.map((item, idx) => (
        <div
          key={idx}
          className="relative group flex sm:flex-col sm:items-center cursor-pointer"
        >
          <div className="flex justify-center items-center flex-start">
            {item.href ? (
              <a
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex"
              >
                {item.icon}
              </a>
            ) : (
              <div onClick={item.onClick}>{item.icon}</div>
            )}

            {/* Mobile: show name beside icon */}
            <span className="mt-2 text-xs text-center text-black sm:hidden pl-2 mb-2">
              {item.name}
            </span>
          </div>

          {/* Desktop: tooltip hover */}
          <div className="hidden sm:block absolute top-full mt-2 left-1/2 -translate-x-1/2 bg-black text-white text-xs px-2 py-1 rounded whitespace-nowrap opacity-0 group-hover:opacity-100 transition duration-200 z-50 pointer-events-none">
            {item.name}
          </div>
        </div>
      ))}

      {/* Hidden YouTube iframe for autoplay */}
      {isPlaying && (
        <iframe
          width="0"
          height="0"
          src={`https://www.youtube.com/embed/${YOUTUBE_ID}?autoplay=1&controls=0&loop=1&playlist=${YOUTUBE_ID}`}
          allow="autoplay"
          style={{ display: "none" }}
          title="YouTube audio"
        />
      )}
    </div>
  );
};

export default SongPlayerWithSocial;
