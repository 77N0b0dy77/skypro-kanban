
import Card from "../Card/Card";
import { ColumnRoot, ColumnTitle, CardsList } from "./Column.styled";

function Column({ title, cards }) {
  return (
    <ColumnRoot>
      <ColumnTitle>{title}</ColumnTitle>
      <CardsList>
        {cards.map((card) => (
          <Card
            key={card._id || card.id}
            {...card}
            id={card._id || card.id}
          />
        ))}
      </CardsList>
    </ColumnRoot>
  );
}

export default Column;
