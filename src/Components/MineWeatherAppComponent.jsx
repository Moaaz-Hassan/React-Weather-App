import sunny from "../assets/sunny.png";
import cloudy from "../assets/cloudy.png";
import rainy from "../assets/rainy.png";
import snowy from "../assets/snowy.png";

import { fetchCurrentWeatherData } from "../Services/ApiServices";
import { useEffect, useState } from "react";

function MineWeatherAppComponent() {
  
  // State to store weather data returned from the API
  const [data, setdata] = useState(null);
  // State to store the user's search input (city name)
  const [SearchInput, setSearchInput] = useState();

  // Fetch weather data based on the searched city name.
  async function search() {
    if (SearchInput.trim() !== "") {
      setdata(null); // Reset data to trigger loading state
      const respons = await fetchCurrentWeatherData(SearchInput.trim());
      setdata(respons);
    }
  }

  
  // Handles keyboard events inside the input field. 
  // call search function when the Enter key is pressed
  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      setSearchInput(""); // Clear input after search
      search();
    }
  };


  // Runs once when the component mounts. 
  // Fetches weather data based on user's current location
  useEffect(() => {
    async function fech() {
      const respos = await fetchCurrentWeatherData();
      setdata(respos);
    }
    fech();
  }, []);


  // Maps weather conditions to corresponding weather images
  const weatherImages = {
    Clear: sunny,
    Clouds: cloudy,
    Rain: rainy,
    Snow: snowy,
    Haze: cloudy,
    Mist: cloudy,
    Smoke:sunny,
    Drizzle : rainy,
  };

  // Selects the appropriate image based on weather status
  const weatherImage = data ? weatherImages[data.weatherStatus] : null;

  // Defines background gradients based on weather type
  const weatherBg = {
    Clear: "bg-linear-to-r from-orange-100 to-orange-300",
    Clouds: "bg-linear-to-r from-sky-100 to-sky-300",
    Rain: "bg-linear-to-r from-cyan-100 to-cyan-300",
    Snow: "bg-linear-to-r from-sky-100 to-sky-300",
    Haze: "bg-linear-to-r from-cyan-100 to-cyan-300",
    Mist: "bg-linear-to-r from-cyan-100 to-cyan-400",
    Smoke: "bg-linear-to-r from-orange-100 to-orange-300",
    Drizzle : "bg-linear-to-r from-cyan-100 to-cyan-300",
  };
  
  
  // Choose background depending on API response status
  const background = data && data.RequestStatus === 200
    ? weatherBg[data.weatherStatus]
    : "bg-linear-to-r from-cyan-200 to-cyan-400";

  return (
    <div
      className={`min-h-screen overflow-hidden flex items-center justify-center ${background}`}
    >
      <div
        className={` ${background} relative h-[635px] md:min-h-[98%] w-[350px]  shadow overflow-visible rounded-2xl p-5`}
      >
        {data ? (
          <div>
            <img
              src={weatherImage}
              alt=""
              className="max-w-none absolute top-0 z-0 -left-[100%] max-w-none -translate-x-[9%]"
            />
            <div className="pl-7 pr-7">
              <div className="flex gap-1 text-gray-800 mb-2 align-middle -translate-x-[1%]">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="size-6"
                >
                  <path
                    fillRule="evenodd"
                    d="m11.54 22.351.07.04.028.016a.76.76 0 0 0 .723 0l.028-.015.071-.041a16.975 16.975 0 0 0 1.144-.742 19.58 19.58 0 0 0 2.683-2.282c1.944-1.99 3.963-4.98 3.963-8.827a8.25 8.25 0 0 0-16.5 0c0 3.846 2.02 6.837 3.963 8.827a19.58 19.58 0 0 0 2.682 2.282 16.975 16.975 0 0 0 1.145.742ZM12 13.5a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z"
                    clipRule="evenodd"
                  />
                </svg>
                <h2 className=" text-lg -translate-y-[10%] font-bold ">
                  {data ? data.Location : null}
                </h2>
              </div>
              <div className=" flex w-fit relative ">
                <input
                  type="text"
                  className=" border-[2px] h-9 w-65 rounded-2xl border-gray-700 outline-0 pl-3 pr-7 placeholder:font-bold placeholder:text-sm text-md font-bold text-gray-700 placeholder:text-gray-700"
                  placeholder="Enter Location"
                  onChange={(e) => {
                    setSearchInput(e.target.value);
                  }}
                  value={SearchInput}
                  onKeyDown={handleKeyDown}
                />
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="size-5 absolute right-1 top-[50%] -translate-y-[60%] cursor-pointer"
                >
                  <path
                    fillRule="evenodd"
                    d="M10.5 3.75a6.75 6.75 0 1 0 0 13.5 6.75 6.75 0 0 0 0-13.5ZM2.25 10.5a8.25 8.25 0 1 1 14.59 5.28l4.69 4.69a.75.75 0 1 1-1.06 1.06l-4.69-4.69A8.25 8.25 0 0 1 2.25 10.5Z"
                    clipRule="evenodd"
                    className=" text-gray-700 "
                  />
                </svg>
              </div>
            </div>
            {data.RequestStatus !== 200 ? (
              <div className=" text-center mt-5">
                <h2 className=" text-red-500 text-lg font-bold">
                  Not Found Name 😒
                </h2>
              </div>
            ) : (
              <div>
                <div className="  flex flex-col justify-between   p-3  gap-4 items-center relative top-47">
                  <h1 className="font-bold text-gray-700 text-[25px]">
                    {data ? data.weatherStatus : null}
                  </h1>
                  <h1 className="font-extrabold text-gray-700 text-[80px] ">
                    {data ? data.Temperature : null}&deg;
                  </h1>
                  <h1 className=" font-bold text-gray-700 ">
                    {data ? data.Date : null}
                  </h1>
                </div>
                <div className=" relative top-48 max-h-[20%]] flex justify-between gap-4">
                  <div className=" bg-transparent w-[50%] rounded-xl p-3 flex flex-col justify-between items-center">
                    <h2>Humidity</h2>
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      height="28px"
                      viewBox="0 -960 960 960"
                      width="28px"
                      fill="currentColor"
                      className="text-white "
                    >
                      <path d="M491-200q12-1 20.5-9.5T520-230q0-14-9-22.5t-23-7.5q-41 3-87-22.5T343-375q-2-11-10.5-18t-19.5-7q-14 0-23 10.5t-6 24.5q17 91 80 130t127 35ZM480-80q-137 0-228.5-94T160-408q0-100 79.5-217.5T480-880q161 137 240.5 254.5T800-408q0 140-91.5 234T480-80Zm0-80q104 0 172-70.5T720-408q0-73-60.5-165T480-774Q361-665 300.5-573T240-408q0 107 68 177.5T480-160Zm0-320Z" />
                    </svg>
                    <h2>{data ? data.humidity : null}%</h2>
                  </div>
                  <div className=" bg-transparent w-[50%] rounded-xl p-3 flex flex-col justify-between items-center">
                    <h2>Wind</h2>
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      height="28px"
                      viewBox="0 -960 960 960"
                      width="28px"
                      fill="currentColor"
                      className="text-white"
                    >
                      <path d="M460-160q-50 0-85-35t-35-85h80q0 17 11.5 28.5T460-240q17 0 28.5-11.5T500-280q0-17-11.5-28.5T460-320H80v-80h380q50 0 85 35t35 85q0 50-35 85t-85 35ZM80-560v-80h540q26 0 43-17t17-43q0-26-17-43t-43-17q-26 0-43 17t-17 43h-80q0-59 40.5-99.5T620-840q59 0 99.5 40.5T760-700q0 59-40.5 99.5T620-560H80Zm660 320v-80q26 0 43-17t17-43q0-26-17-43t-43-17H80v-80h660q59 0 99.5 40.5T880-380q0 59-40.5 99.5T740-240Z" />
                    </svg>
                    <h2>{data ? data.windSpeed : null} km/h</h2>
                  </div>
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="w-[100%] h-[100%]  flex items-center justify-center">
            {" "}
            <div className="w-10 h-10 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>{" "}
          </div>
        )}
      </div>
    </div>
  );
}

//

export default MineWeatherAppComponent;
