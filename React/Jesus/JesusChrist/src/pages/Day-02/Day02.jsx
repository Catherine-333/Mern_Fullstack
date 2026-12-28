import DayProgramsPage from "../../components/DayProgramsPage";
import Day02Links from "../../links/Day02Links";
import { getDayById } from "../../data/daysData";

const Day02 = () => {
  const day = getDayById("day-02");
  return <DayProgramsPage day={day} LinksComponent={Day02Links} />;
};

export default Day02;
