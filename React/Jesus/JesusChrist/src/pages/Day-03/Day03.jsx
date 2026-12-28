import DayProgramsPage from "../../components/DayProgramsPage";
import Day03Links from "../../links/Day03Links";
import { getDayById } from "../../data/daysData";

const Day03 = () => {
  const day = getDayById("day-03");
  return <DayProgramsPage day={day} LinksComponent={Day03Links} />;
};

export default Day03;
