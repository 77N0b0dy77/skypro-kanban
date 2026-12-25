
import { Link, useLocation } from "react-router-dom";
import {
  CardItem,
  CardSurface,
  CardTop,
  Topic,
  MoreLink,
  MoreDot,
  CardBody,
  CardTitle,
  CardDate,
  CalendarIcon,
} from "./Card.styled";

const topicColors = {
  Research: "green",
  Copywriting: "purple",
  "Web Design": "orange",
};

function Card({ id, topic, title, date, onDragStart, onDragEnd, isDragging }) {
  const location = useLocation();
  const color = topicColors[topic] || "gray";

  const taskLinkState = {
    backgroundLocation: location,
  };

  const formattedDate = date
    ? new Date(date).toLocaleString("ru-RU", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      })
    : "";

  return (
    <CardItem
      draggable
      onDragStart={(event) => onDragStart(event, id)}
      onDragEnd={onDragEnd}
      $isDragging={isDragging}
    >
      <CardSurface>
        <CardTop>
          <Topic $color={color}>{topic}</Topic>

          <MoreLink
            as={Link}
            to={`/card/${id}`}
            state={taskLinkState}
            aria-label={`Открыть задачу: ${title}`}
            draggable={false}
          >
            <MoreDot />
            <MoreDot />
            <MoreDot />
          </MoreLink>
        </CardTop>

        <CardBody>
          <Link to={`/card/${id}`} state={taskLinkState} draggable={false}>
            <CardTitle>{title}</CardTitle>
          </Link>

          <CardDate>
            <CalendarIcon viewBox="0 0 13 13" aria-hidden="true">
              <rect x="1.2" y="2" width="10.6" height="9.7" rx="1.2" />
              <path d="M1.2 4.1h10.6M3.3 1.2v1.6M9.7 1.2v1.6" />
            </CalendarIcon>
            <span>{formattedDate}</span>
          </CardDate>
        </CardBody>
      </CardSurface>
    </CardItem>
  );
}

export default Card;
