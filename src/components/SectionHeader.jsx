
const SectionHeader = ({ badgeText, title, highlightedText, description }) => {
  return (
    <div className="max-w-4xl mx-auto text-center pt-20">
      <button className="bg-[#05232B]  text-white px-5 py-2 rounded-full border-2 border-[#00AE6B80] font-medium text-xl mb-5">
        {badgeText}
      </button>
      <h2 className="text-3xl lg:text-5xl font-bold text-white mb-8">
        {title} <span className="text-[#00AE6B]">{highlightedText}</span>
      </h2>
      <p className="text-xl  text-[#D3D3D3] mb-12 leading-relaxed px-5 sm:px-0">
        {description}
      </p>
    </div>
  );
};

export default SectionHeader;
