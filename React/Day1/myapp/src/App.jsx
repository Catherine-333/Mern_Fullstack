import About from "./Components/About";
import profilePhoto from "./assets/profile-photo.jpeg";

const App = () => {
  return (
    <>
      <div className="bg-blue-500 p-5">
        <h1>this is my app</h1>
      </div>
      <img
        src={profilePhoto}
        alt="Profile"
        className="mx-auto my-6 w-full max-w-sm rounded-lg object-cover"
      />
      <About />
    </>
  );
};

export default App;