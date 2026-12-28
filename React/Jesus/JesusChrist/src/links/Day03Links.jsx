import ProgramLinksGrid from "../components/ProgramLinksGrid";
import { getDayById } from "../data/daysData";

const Day03Links = () => {
  const day = getDayById("day-03");
  return <ProgramLinksGrid programs={day.programs} />;
};

export default Day03Links;
