import { Route, Routes } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import ProgramWrapper from "../components/ProgramWrapper";
import { getDayById } from "../data/daysData";

import Home from "../pages/Home";
import NotFound from "../pages/NotFound";

// Day Pages
import Day01 from "../pages/Day-01/Day01";
import Day02 from "../pages/Day-02/Day02";
import Day03 from "../pages/Day-03/Day03";
import Day04 from "../pages/Day-04/Day04";
import Day05 from "../pages/Day-05/Day05";
import Day06 from "../pages/Day-06/Day06";
import Day07 from "../pages/Day-07/Day07";
import Day08 from "../pages/Day-08/Day08";
import Day09 from "../pages/Day-09/Day09";

// Day-01 Components
import MyFirstApp from "../components/Day-01/MyFirstApp";
import Day01About from "../components/Day-01/About";

// Day-02 Components
import StudentPortalApp from "../components/Day-02/StudentPortalApp";
import StudentProfile from "../components/Day-02/Studentprofile";
import Day02Navbar from "../components/Day-02/Nabvar";
import Day02Footer from "../components/Day-02/Footer";

// Day-03 Components
import FreshMartApp from "../components/Day-03/FreshMartApp";
import CardDemo from "../components/Day-03/CardDemo";
import ActionButtonDemo from "../components/Day-03/ActionButtonDemo";
import Cards from "../components/Day-03/Cards";
import Day03Input from "../components/Day-03/Input";

// Day-04 Components
import RenderingLayout from "../components/Day-04/RenderingLayout";
import RenderingHome from "../components/Day-04/RenderingHome";
import RenderingAbout from "../components/Day-04/RenderingAbout";
import RenderingContact from "../components/Day-04/RenderingContact";
import RenderingLogin from "../components/Day-04/RenderingLogin";
import JsxExpressionsArticle from "../components/Day-04/JsxExpressionsArticle";
import ContactArticle from "../components/Day-04/ContactArticle";

// Day-05 Components
import Day05Layout from "../components/Day-05/Day05Layout";
import Day05Home from "../components/Day-05/Day05Home";
import Day05About from "../components/Day-05/Day05About";
import Day05Contact from "../components/Day-05/Day05Contact";
import Day05Login from "../components/Day-05/Day05Login";

// Day-06 Components
import CounterApp from "../components/Day-06/CounterApp";
import PasswordToggle from "../components/Day-06/PasswordToggle";
import Day06Navbar from "../components/Day-06/Navbar";

// Day-07 Components
import ProductManagement from "../components/Day-07/ProductManagement";
import UserProfileManagement from "../components/Day-07/UserProfileManagement";
import FruitManagement from "../components/Day-07/FruitManagement";
import NumberManagement from "../components/Day-07/NumberManagement";

// Day-08 Components
import FormHandling from "../components/Day-08/FormHandling";
import FruitList from "../components/Day-08/FruitList";

// Day-09 Components
import ReactForm from "../components/Day-09/ReactForm";
import UserList from "../components/Day-09/UserList";

const wrapProgram = (dayId, programId, element) => {
  const day = getDayById(dayId);
  const program = day.programs.find((item) => item.id === programId);
  return (
    <ProgramWrapper day={day} program={program}>
      {element}
    </ProgramWrapper>
  );
};

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<MainLayout />}>
        <Route index element={<Home />} />

        {/* Day-01 */}
        <Route path="day-01" element={<Day01 />} />
        <Route
          path="day-01/my-first-app"
          element={wrapProgram("day-01", "my-first-app", <MyFirstApp />)}
        />
        <Route
          path="day-01/about"
          element={wrapProgram("day-01", "about", <Day01About />)}
        />

        {/* Day-02 */}
        <Route path="day-02" element={<Day02 />} />
        <Route
          path="day-02/student-portal"
          element={wrapProgram("day-02", "student-portal", <StudentPortalApp />)}
        />
        <Route
          path="day-02/student-profile"
          element={wrapProgram("day-02", "student-profile", <StudentProfile />)}
        />
        <Route
          path="day-02/navbar"
          element={wrapProgram("day-02", "navbar", <Day02Navbar />)}
        />
        <Route
          path="day-02/footer"
          element={wrapProgram("day-02", "footer", <Day02Footer />)}
        />

        {/* Day-03 */}
        <Route path="day-03" element={<Day03 />} />
        <Route
          path="day-03/freshmart"
          element={wrapProgram("day-03", "freshmart", <FreshMartApp />)}
        />
        <Route
          path="day-03/card-demo"
          element={wrapProgram("day-03", "card-demo", <CardDemo />)}
        />
        <Route
          path="day-03/action-button"
          element={wrapProgram("day-03", "action-button", <ActionButtonDemo />)}
        />
        <Route
          path="day-03/cards"
          element={wrapProgram("day-03", "cards", <Cards />)}
        />
        <Route
          path="day-03/input"
          element={wrapProgram("day-03", "input", <Day03Input />)}
        />

        {/* Day-04 */}
        <Route path="day-04" element={<Day04 />} />
        <Route
          path="day-04/rendering"
          element={wrapProgram("day-04", "rendering", <RenderingLayout />)}
        >
          <Route index element={<RenderingHome />} />
          <Route path="about" element={<RenderingAbout />} />
          <Route path="contact" element={<RenderingContact />} />
          <Route path="login" element={<RenderingLogin />} />
        </Route>
        <Route
          path="day-04/jsx-expressions"
          element={wrapProgram(
            "day-04",
            "jsx-expressions",
            <JsxExpressionsArticle />,
          )}
        />
        <Route
          path="day-04/contact-article"
          element={wrapProgram(
            "day-04",
            "contact-article",
            <ContactArticle />,
          )}
        />

        {/* Day-05 */}
        <Route path="day-05" element={<Day05 />} />
        <Route
          path="day-05/router-navigation"
          element={wrapProgram("day-05", "router-navigation", <Day05Layout />)}
        >
          <Route index element={<Day05Home />} />
          <Route path="about" element={<Day05About />} />
          <Route path="contact" element={<Day05Contact />} />
          <Route path="login" element={<Day05Login />} />
        </Route>

        {/* Day-06 */}
        <Route path="day-06" element={<Day06 />} />
        <Route
          path="day-06/counter"
          element={wrapProgram("day-06", "counter", <CounterApp />)}
        />
        <Route
          path="day-06/password-toggle"
          element={wrapProgram("day-06", "password-toggle", <PasswordToggle />)}
        />
        <Route
          path="day-06/navbar"
          element={wrapProgram("day-06", "navbar", <Day06Navbar />)}
        />

        {/* Day-07 */}
        <Route path="day-07" element={<Day07 />} />
        <Route
          path="day-07/product-management"
          element={wrapProgram(
            "day-07",
            "product-management",
            <ProductManagement />,
          )}
        />
        <Route
          path="day-07/user-profile"
          element={wrapProgram(
            "day-07",
            "user-profile",
            <UserProfileManagement />,
          )}
        />
        <Route
          path="day-07/fruit-management"
          element={wrapProgram(
            "day-07",
            "fruit-management",
            <FruitManagement />,
          )}
        />
        <Route
          path="day-07/number-management"
          element={wrapProgram(
            "day-07",
            "number-management",
            <NumberManagement />,
          )}
        />

        {/* Day-08 */}
        <Route path="day-08" element={<Day08 />} />
        <Route
          path="day-08/form-handling"
          element={wrapProgram("day-08", "form-handling", <FormHandling />)}
        />
        <Route
          path="day-08/fruit-list-crud"
          element={wrapProgram("day-08", "fruit-list-crud", <FruitList />)}
        />

        {/* Day-09 */}
        <Route path="day-09" element={<Day09 />} />
        <Route
          path="day-09/react-form"
          element={wrapProgram("day-09", "react-form", <ReactForm />)}
        />
        <Route
          path="day-09/editable-user-list"
          element={wrapProgram("day-09", "editable-user-list", <UserList />)}
        />

        {/* 404 Fallback */}
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
};

export default AppRoutes;
