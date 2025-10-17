const libraryStaff = [
  { name: "Dr.Simhachalam Terli", designation: "Assistant Librarian" },
  { name: "Mr.Vijaya Kumar Balla", designation: "Library Assistant" },
  { name: "Mr.Sateesh Sunkara", designation: "Junior Assistant" },
  { name: "Mr.Durga Prasad Setti", designation: "Record Assistant" },
  { name: "Mrs.G.Surya Kumari", designation: "Sweeper" },
];
const gallaryImageLinks = [
  {
    title: "Digital Library",
    text: "Access a vast collection of e-resources and digital archives.",
    link: "https://old.aknu.edu.in/images/Central%20FC%20Images/1%20(1).jpg",
  },
  {
    title: "Reading Room",
    text: "A peaceful space dedicated to focused study and research.",
    link: "https://old.aknu.edu.in/images/Central%20FC%20Images/1%20(15).jpg",
  },
  {
    title: "Magazines",
    text: "Stay updated with the latest publications and periodicals.",
    link: "https://old.aknu.edu.in/images/Central%20FC%20Images/1%20(8.).jpg",
  },
  {
    title: "Library",
    text: "Explore our extensive collection of books and resources.",
    link: "https://old.aknu.edu.in/images/Central%20FC%20Images/1%20(3).jpg",
  },
];

const LibraryStaffCard = ({ name, designation }) => (
  <div className="border-2 border-teal-600 rounded-lg p-[20px]">
    <div className="text-[26px] text-black font-bold">{name}</div>
    <div className="text-gray-700">
      <p className="text-[15px]">Designation</p>
      <div className="text-[16px]">{designation}</div>
    </div>
  </div>
);

export default function Section_Librarian() {
  return (
    <div className="flex flex-col md:flex-row w-full min-h-[260px]">
      <div className="bg-teal-700 md:w-1/4 flex flex-col items-center justify-start pt-10 pb-6">
        <img
          src="https://aknu.edu.in/Library/images/SAJANARAJ.jpg"
          alt="Dr. N Sajna Raj"
          className="w-[210px] h-[210px] object-cover bg-white border-4 border-white mb-4 shadow-md"
        />
        <div className="text-white font-bold text-xl mt-4 mb-1 text-center w-[90%]">
          Dr. N Sajna Raj
        </div>
        <div className="text-white text-lg text-center w-[90%] mt-2.5">
          Coordinator, Library Affairs
        </div>
        <div className="text-white text-base mb-1 text-center w-[90%] mt-4">
          Phone: +91 1234567890
        </div>
        <div className="text-white text-base text-center w-[90%]">
          Email: librarian@university.edu
        </div>
      </div>

      <div className="bg-white md:w-3/4 p-10 flex flex-col justify-center">
        <div className="font-bold text-teal-700 text-lg mb-4">
          About The Librarian
        </div>
        <div className="text-[#374151] text-base leading-relaxed">
          Dr. N Sajna Raj serves as the Coordinator of Library Affairs at
          Adikavi Nannaya University. With extensive experience in library
          sciences, Dr. Raj oversees the operations of the Dr BR Ambedkar
          Central Library, ensuring it meets the academic needs of students and
          faculty. The library under Dr. Raj's guidance has grown to house over
          100,000 volumes and maintains subscriptions to 1,200+ academic
          journals across various disciplines.
        </div>
      </div>
    </div>
  );
}
export function Section_LibraryStaff() {
  return (
    <section className="overflow-x-auto ">
      <table className="min-w-full text-left border border-[#ccc]">
        <thead className="bg-teal-700 text-white">
          <tr>
            <th className="px-4 py-3">S.No</th>
            <th className="px-4 py-3">Staff Member</th>
            <th className="px-4 py-3">Designation</th>
            <th className="px-4 py-3">Email</th>
            <th className="px-4 py-3">Image</th>
            <th className="px-4 py-3">Profile</th>
          </tr>
        </thead>
        <tbody>
          {libraryStaff.map((staff, index) => (
            <tr key={index} className="border-t border-[#ccc] hover:bg-gray-50">
              <td className="px-4 py-3">{index + 1}</td>
              <td className="px-4 py-3 font-medium">{staff.name}</td>
              <td className="px-4 py-3">{staff.designation}</td>
              <td className="px-4 py-3">
                {staff.email || "library@aknu.edu.in"}
              </td>
              <td className="px-4 py-3">
                <div className="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center">
                  <span className="text-gray-500 text-lg">
                    {staff.name.charAt(0)}
                  </span>
                </div>
              </td>
              <td className="px-4 py-3">
                <button
                  className="text-teal-700 underline hover:text-[#005a50]"
                  onClick={() => console.log("View profile:", staff.name)}
                  type="button"
                >
                  View
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}

export function Section_LibraryGallary() {
  return (
    <section className="relative mt-6">
      {/* Interactive Background */}
      <div className="absolute-z-10" />

      {/* Gallery Grid */}
      <div className="container mx-auto px-4 py-1">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl  font-bold text-teal-700 mb-4">
            Library Spaces
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Explore our world-class facilities through these immersive visuals
          </p>
        </div>

        {/* Dynamic Masonry Grid */}
        <div className="columns-1 md:columns-2 lg:columns-3 gap-8 space-y-8">
          {gallaryImageLinks.map((item, index) => (
            <div
              key={index}
              className="break-inside-avoid relative group cursor-pointer transform hover:scale-[1.02] transition-all duration-500"
            >
              {/* Image Container */}
              <div className="relative overflow-hidden rounded-2xl shadow-xl">
                <img
                  src={item.link}
                  alt={item.title}
                  className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-110"
                  loading="lazy"
                />

                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

                {/* Content */}
                <div className="absolute bottom-0 left-0 p-6 w-full transition-all duration-500 group-hover:pb-8">
                  <h3 className="text-3xl font-bold text-white mb-2">
                    {item.title}
                  </h3>
                  <div className="h-px w-16 bg-teal-300 mb-3 transition-all duration-500 group-hover:w-24" />
                  <p className="text-white/80 text-sm opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500">
                    {item.text}
                  </p>
                </div>

                {/* Interactive Button */}
              </div>
            </div>
          ))}
        </div>

        {/* View More Button */}
        <div className="text-center mt-16"></div>
      </div>
    </section>
  );
}
