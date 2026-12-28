import DayProgramsPage from "../../components/DayProgramsPage";
import Day04Links from "../../links/Day04Links";
import { getDayById } from "../../data/daysData";

const Day04 = () => {
  const day = getDayById("day-04");
  return <DayProgramsPage day={day} LinksComponent={Day04Links} />;
};

export default Day04;
