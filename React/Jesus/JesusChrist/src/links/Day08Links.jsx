import ProgramLinksGrid from "../components/ProgramLinksGrid";
import { getDayById } from "../data/daysData";

const Day08Links = () => {
  const day = getDayById("day-08");
  return <ProgramLinksGrid programs={day.programs} />;
};

export default Day08Links;
