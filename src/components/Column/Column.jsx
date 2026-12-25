
import { useState } from "react";
import Card from "../Card/Card";
import {
  ColumnRoot,
  ColumnTitle,
  CardsList,
} from "./Column.styled";

function Column({ title, cards, onMoveTask }) {
  const [isOver, setIsOver] = useState(false);
  const [draggedId, setDraggedId] = useState(null);

  const handleDragStart = (event, id) => {
    setDraggedId(id);
    event.dataTransfer.effectAllowed = "move";
    event.dataTransfer.setData("text/plain", String(id));
  };

  const handleDragEnd = () => {
    setDraggedId(null);
    setIsOver(false);
  };

  const handleDragOver = (event) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = "move";
    setIsOver(true);
  };

  const handleDragLeave = (event) => {
    if (!event.currentTarget.contains(event.relatedTarget)) {
      setIsOver(false);
    }
  };

  const handleDrop = async (event) => {
    event.preventDefault();
    setIsOver(false);

    const id = event.dataTransfer.getData("text/plain");

    if (!id) return;

    const task = cards.find(
      (card) => String(card._id || card.id) === id
    );

    await onMoveTask(id, title);
    setDraggedId(null);
  };

  return (
    <ColumnRoot>
      <ColumnTitle>{title}</ColumnTitle>

      <CardsList
        $isOver={isOver}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
      >
        {cards.map((card) => {
          const id = String(card._id || card.id);

          return (
            <Card
              key={id}
              {...card}
              id={id}
              isDragging={draggedId === id}
              onDragStart={handleDragStart}
              onDragEnd={handleDragEnd}
            />
          );
        })}
      </CardsList>
    </ColumnRoot>
  );
}

export default Column;
