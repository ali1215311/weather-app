import Header from "./components/header/Header";
import WeatherBoard from "./components/weather/WeatherBoard";

import BgIamge from "./assets/body-bg.png";

const App = () => {
  return (
    <div
      style={{ backgroundImage: `url(${BgIamge})` }}
      className={`bg-body text-light bg-no-repeat bg-cover font-Roboto h-screen grid place-items-center`}
    >
      <Header />
      <main>
        <section>
          <WeatherBoard />
        </section>
      </main>
    </div>
  );
};
export default App;
