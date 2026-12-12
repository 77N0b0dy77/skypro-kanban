import { useEffect, useState } from "react";
import Column from "../Column/Column";
import cards from "../../../data";
import { MainRoot, MainContainer, MainContent, Loading } from "./Main.styled";

const columns = [
  { title: "Без статуса" },
  { title: "Нужно сделать" },
  { title: "В работе" },
  { title: "Тестирование" },
  { title: "Готово" },
];

function Main() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <MainRoot>
      <MainContainer>
        {isLoading ? (
          <Loading>Данные загружаются</Loading>
        ) : (
          <MainContent>
            {columns.map((column) => (
              <Column
                key={column.title}
                title={column.title}
                cards={cards.filter((card) => card.status === column.title)}
              />
            ))}
          </MainContent>
        )}
      </MainContainer>
    </MainRoot>
  );
}

export default Main;
