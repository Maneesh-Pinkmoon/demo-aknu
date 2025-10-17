export default function DropDownSection({
  children,
  isSectionOpen = false,
  sectionTitle = "",
  onOpenClick = () => null,
  onCloseClick = () => null,
}) {
  return (
    <div className="mb-4 border border-[#ddd] shadow-sm duration-300">
      <button
        className="w-full text-left py-3 px-4 bg-teal-700 text-white font-semibold text-lg flex justify-between items-center"
        onClick={isSectionOpen ? onOpenClick : onCloseClick}
      >
        {sectionTitle}
        <span
          className={`transform transition-transform duration-300 ${
            isSectionOpen ? "rotate-180" : "rotate-0"
          }`}
        >
          ▼
        </span>
      </button>

      {isSectionOpen && (
        <div className="flex flex-col p-[50px_20px] w-full duration-300">
          {children}
        </div>
      )}
    </div>
  );
}
