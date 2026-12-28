import DayProgramsPage from "../../components/DayProgramsPage";
import Day06Links from "../../links/Day06Links";
import { getDayById } from "../../data/daysData";

const Day06 = () => {
  const day = getDayById("day-06");
  return <DayProgramsPage day={day} LinksComponent={Day06Links} />;
};

export default Day06;
