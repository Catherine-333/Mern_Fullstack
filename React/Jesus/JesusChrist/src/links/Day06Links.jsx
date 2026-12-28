import ProgramLinksGrid from "../components/ProgramLinksGrid";
import { getDayById } from "../data/daysData";

const Day06Links = () => {
  const day = getDayById("day-06");
  return <ProgramLinksGrid programs={day.programs} />;
};

export default Day06Links;
