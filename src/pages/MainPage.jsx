import Column from "../components/Column/Column";
import PageLayout from "../components/PageLayout";
import { useTasks } from "../context/TasksContext";
import { MainRoot, MainContainer, MainContent } from "../components/Main/Main.styled";

const columns = ["Без статуса", "Нужно сделать", "В работе", "Тестирование", "Готово"];

export default function MainPage() {
  const { tasks } = useTasks();

  return (
    <PageLayout>
      <MainRoot>
        <MainContainer>
          <MainContent>
            {columns.map((title) => (
              <Column
                key={title}
                title={title}
                cards={tasks.filter((task) => task.status === title)}
              />
            ))}
          </MainContent>
        </MainContainer>
      </MainRoot>
    </PageLayout>
  );
}
