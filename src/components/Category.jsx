const categories = [
  "All",
  "Music",
  "Education",
  "Comedy",
  "Tech",
  "Gaming",
  "News",
];

function Category({ selected, setSelected }) {
  return (
    <div className="flex gap-3 mt-6 flex-wrap">
      {categories.map((item) => (
        <button
          key={item}
          onClick={() => setSelected(item)}
          className={`px-4 md:px-5 py-2 rounded-full transition ${
            selected === item
              ? "bg-cyan-500 text-white"
              : "bg-[#111827] text-gray-300"
          }`}
        >
          {item}
        </button>
      ))}
    </div>
  );
}

export default Category;