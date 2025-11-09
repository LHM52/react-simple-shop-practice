import { useEffect, useState } from "react";
import { cn } from "../utils/cn";

const TabUi = () => {
  const [tab, setTabs] = useState<number>(0);
  const [opacity, setOpacity] = useState<number>(0);

  const tabData = [
    { label: "탭1", content: "내용0" },
    { label: "탭2", content: "내용1" },
    { label: "탭3", content: "내용2" },
  ];

  const handleTabChange = (index: number) => {
    if (index === tab) return;

    setOpacity(0);
    setTabs(index);
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      setOpacity(1);
    }, 10);

    return () => clearTimeout(timer);
  }, [tab]);

  const tabContents = tabData.map((data, index) => (
    <>
      <div
        key={index}
        role="tabpanel"
        className={cn(
          "mt-4 transition-opacity duration-500 ease-in-out",
          opacity === 0 ? "opacity-0" : "opacity-100"
        )}
      >
        <p className="text-gray-700">{data.content}</p>
      </div>
    </>
  ));

  return (
    <div className="w-full max-w-[1200px] m-auto">
      <div className=" -mb-px border-b border-gray-200">
        <div role="tablist" className="flex gap-1">
          {tabData.map((data, i) => (
            <button
              key={i}
              role="tab"
              aria-selected={tab === i}
              className={cn(
                "border-b-2 px-4 py-2 text-sm font-medium transition-colors",
                tab === i
                  ? "border-blue-600 text-blue-600 hover:text-blue-700"
                  : "border-transparent text-gray-600 hover:text-gray-700"
              )}
              onClick={() => {
                handleTabChange(i);
              }}
            >
              {data.label}
            </button>
          ))}
        </div>
      </div>
      {tabContents[tab]}
    </div>
  );
};

export default TabUi;
