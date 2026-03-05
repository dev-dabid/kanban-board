import { useState, useRef } from "react";

const App = () => {
  const [items, setItems] = useState(["card1", "card2", "card3", "card4"]);
  const dragIndexItem = useRef<number | null>(null);

  const handleDragStart = (index: number) => {
    dragIndexItem.current = index;
  };

  const handleDragEnter = (targetIndex: number) => {
    const sourceIndex = dragIndexItem.current;

    if (sourceIndex !== null && sourceIndex !== targetIndex) {
      const newList = [...items];
      const movedItem = newList[sourceIndex];

      newList.splice(sourceIndex, 1);
      newList.splice(targetIndex, 0, movedItem);

      dragIndexItem.current = targetIndex;

      setItems(newList);
    }
  };
  return (
    <div className="grid grid-cols-2 gap-2">
      {items.map((item, index) => (
        <div
          key={item}
          draggable
          onDragStart={(e) => handleDragStart(index)}
          onDragEnter={() => handleDragEnter(index)}
          onDragOver={(e) => e.preventDefault()}
          className="p-4 bg-blue-500 text-white cursor-move rounded shadow-md"
        >
          {item}
        </div>
      ))}
    </div>
  );
};

export default App;
