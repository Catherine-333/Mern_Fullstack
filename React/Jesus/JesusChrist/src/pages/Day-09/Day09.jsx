import DayProgramsPage from "../../components/DayProgramsPage";
import Day09Links from "../../links/Day09Links";
import { getDayById } from "../../data/daysData";

const Day09 = () => {
  const day = getDayById("day-09");
  return <DayProgramsPage day={day} LinksComponent={Day09Links} />;
};

export default Day09;
