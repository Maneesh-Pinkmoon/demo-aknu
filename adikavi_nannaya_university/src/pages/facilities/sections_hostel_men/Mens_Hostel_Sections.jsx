export function Section_Mens_Warden() {
  return (
    <div className="flex flex-col md:flex-row w-full min-h-[260px]">
      <div className="bg-teal-700 md:w-1/4 flex flex-col items-center justify-start pt-10 pb-6">
        <img
          className="w-[210px] h-[210px] object-cover bg-white border-4 border-white mb-4 shadow-md"
          src="https://aknu.edu.in/images/Prof.%20K%20S%20Ramesh1.jpeg"
          alt="Prof. K S Ramesh"
        />
        <div className="text-white font-bold text-xl mt-4 mb-1 text-center w-[90%]">
          Prof. K S Ramesh
        </div>
        <div className="text-white text-lg text-center w-[90%] mt-2.5">
          Chief Warden, University Men's Hostel
        </div>
        <div className="text-white text-base mb-1 text-center w-[90%] mt-4">
          Phone: +70 93 00 84 80
        </div>
        <div className="text-white text-base text-center w-[90%]">
          Email: warden.mens.hostel@university.edu
        </div>
      </div>

      <div className="bg-white md:w-3/4 p-10 flex flex-col justify-center">
        <div className="font-bold text-teal-700 text-lg mb-4">
          About The Warden
        </div>
        <div className="text-[#374151] text-base leading-relaxed">
          Prof. K S Ramesh serves as the Chief Warden of the University Men's
          Hostel at Adikavi Nannaya University. With a deep commitment to
          student welfare and campus life, Prof. Ramesh ensures the smooth
          administration of the hostel while upholding discipline and fostering
          a sense of community among residents. He plays a pivotal role in
          creating a secure, inclusive, and academically supportive environment
          where students can thrive. Under his leadership, the Men's Hostel
          continues to serve as a home that nurtures personal growth,
          responsibility, and camaraderie.
        </div>
      </div>
    </div>
  );
}

export function Section_Womens_Warden() {
  return (
    <div className="flex flex-col md:flex-row w-full min-h-[260px]">
      <div className="bg-teal-700 md:w-1/4 flex flex-col items-center justify-start pt-10 pb-6">
        <img
          className="w-[210px] h-[210px] object-cover bg-white border-4 border-white mb-4 shadow-md"
          src="https://aknu.edu.in/images/Dr.%20K.%20Ramaneswari.jpeg"
          alt="Prof. K. Ramaneswari"
        />
        <div className="text-white font-bold text-xl mt-4 mb-1 text-center w-[90%]">
          Prof. K. Ramaneswari
        </div>
        <div className="text-white text-lg text-center w-[90%] mt-2.5">
          Chief Warden, University Women's Hostel
        </div>
        <div className="text-white text-base mb-1 text-center w-[90%] mt-4">
          Phone: 70 93 00 84 81
        </div>
        <div className="text-white text-base text-center w-[90%]">
          Email: warden.women.hostel@university.edu
        </div>
      </div>

      <div className="bg-white md:w-3/4 p-10 flex flex-col justify-center">
        <div className="font-bold text-teal-700 text-lg mb-4">
          About The Warden
        </div>
        <div className="text-[#374151] text-base leading-relaxed">
          Prof. K. Ramaneswari serves as the Chief Warden of the University
          Women's Hostel at Adikavi Nannaya University. With a strong focus on
          student welfare and empowerment, Prof. Ramaneswari oversees the
          administration and daily functioning of the hostel, ensuring a secure,
          inclusive, and nurturing environment for all residents. Her leadership
          fosters a culture of discipline, mutual respect, and academic
          encouragement, making the hostel a supportive space where students can
          thrive both personally and professionally.
        </div>
      </div>
    </div>
  );
}

export function Section_Space() {
  return (
    <div className="bg-white rounded-xl overflow-hidden ">
      <div className="">
        <p className="text-gray-700 leading-relaxed text-lg">
          Spanning three floors in the iconic central building, our library
          features multiple reading rooms with comfortable seating designed to
          encourage study and scholarly discussion, including a 24/7 reading
          room for campus residents.
        </p>
      </div>
    </div>
  );
}

export function FandA() {
  return (
    <div className="bg-white rounded-xl overflow-hidden ">
      <div className="">
        <ul className="space-y-4 list-disc pl-5 text-gray-700 text-[16px]">
          <li>Fully furnished rooms (single & shared occupancy)</li>
          <li>Nutritious meals served daily in the dining hall</li>
          <li>Wi-Fi-enabled study areas and reading rooms</li>
          <li>Common room with TV, newspapers, and indoor games</li>
          <li>Round-the-clock security and resident wardens</li>
          <li>Clean drinking water and regular housekeeping</li>
        </ul>
      </div>
    </div>
  );
}
