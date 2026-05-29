import { useEffect, useState } from "react";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

import Login from "./Login";

function App() {

  const [states, setStates] = useState([]);
  const [districts, setDistricts] = useState([]);
  const [villages, setVillages] = useState([]);

  const [selectedState, setSelectedState] = useState("");
  const [selectedDistrict, setSelectedDistrict] = useState("");

  const [search, setSearch] = useState("");

  const [darkMode, setDarkMode] = useState(false);

  const [isLoggedIn, setIsLoggedIn] = useState(
    localStorage.getItem("token") ? true : false
  );

  const [apiStatus, setApiStatus] = useState({
    states: false,
    districts: false,
    villages: false,
    login: false,
  });

  /* =========================
     CHART DATA
  ========================= */

  const chartData = [
    {
      name: "States",
      value: states.length,
    },
    {
      name: "Districts",
      value: districts.length,
    },
    {
      name: "Villages",
      value: villages.length,
    },
  ];

  /* =========================
     LOAD STATES
  ========================= */

  useEffect(() => {

    fetch("http://localhost:3000/states")
      .then((res) => res.json())
      .then((data) => {

        if (data.success) {

          setStates(data.data || []);

          setApiStatus({
            states: true,
            districts: true,
            villages: true,
            login: true,
          });

        }

      })
      .catch((err) => {

        console.log(err);

      });

  }, []);

  /* =========================
     LOAD DISTRICTS
  ========================= */

  const handleStateChange = async (state) => {

    try {

      setSelectedState(state);

      setSelectedDistrict("");

      setVillages([]);

      const response = await fetch(
        `http://localhost:3000/districts?state=${state}`
      );

      const data = await response.json();

      setDistricts(data.data || []);

    } catch (error) {

      console.log(error);

    }

  };

  /* =========================
     SEARCH VILLAGES
  ========================= */

  const handleDistrictChange = async (district) => {

    try {

      setSelectedDistrict(district);

      const response = await fetch(
        `http://localhost:3000/search?q=${district}`
      );

      const data = await response.json();

      setVillages(data.data || []);

    } catch (error) {

      console.log(error);

    }

  };

  /* =========================
     LOGIN PAGE
  ========================= */

  if (!isLoggedIn) {
  return (
    <Login
      setIsLoggedIn={setIsLoggedIn}
    />
  );
}

  return (

    <div
      className={
        darkMode
          ? "bg-[#0f172a] text-white min-h-screen"
          : "bg-[#f5f7fb] text-black min-h-screen"
      }
    >

      {/* =========================
         NAVBAR
      ========================= */}

      <div
        className={
          darkMode
            ? "w-full bg-[#1e293b] border-b border-gray-700 px-10 py-5 flex justify-between items-center"
            : "w-full bg-white border-b border-gray-200 px-10 py-5 flex justify-between items-center"
        }
      >

        <div>

          <h1 className="text-2xl font-bold text-blue-600">
            VillageAPI
          </h1>

          <p className="text-sm text-gray-500">
            All India Village Intelligence Platform
          </p>

        </div>

        <div className="flex gap-4">

          <button
            onClick={() => setDarkMode(!darkMode)}
            className="bg-gray-900 text-white px-5 py-2 rounded-xl"
          >
            {darkMode ? "Light Mode" : "Dark Mode"}
          </button>
          <button
  onClick={() => {
    localStorage.removeItem("token");
    window.location.reload();
  }}
  className="bg-red-500 hover:bg-red-600 text-white px-5 py-2 rounded-xl"
>
  Logout
</button>

        </div>

      </div>

      {/* =========================
         HERO SECTION
      ========================= */}

      <div className="px-10 py-10">

        <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-3xl p-10 text-white shadow-xl">

          <p className="uppercase tracking-widest text-blue-100 text-sm mb-3">
            Production Ready SaaS Platform
          </p>

          <h1 className="text-5xl font-bold leading-tight">
            All India <br />
            Village Data API
          </h1>

          <p className="mt-5 text-blue-100 text-lg max-w-2xl">
            Scalable village-level location intelligence platform built for
            logistics, fintech, e-commerce and enterprise applications.
          </p>

        </div>

      </div>

      {/* =========================
         STATS
      ========================= */}

      <div className="grid md:grid-cols-3 gap-6 px-10">

        <div className="bg-white p-7 rounded-3xl shadow-sm border border-gray-100">

          <p className="text-gray-500 text-sm">
            Total States
          </p>

          <h2 className="text-4xl font-bold text-gray-800 mt-3">
            {states.length}
          </h2>

        </div>

        <div className="bg-white p-7 rounded-3xl shadow-sm border border-gray-100">

          <p className="text-gray-500 text-sm">
            Districts Loaded
          </p>

          <h2 className="text-4xl font-bold text-blue-600 mt-3">
            {districts.length}
          </h2>

        </div>

        <div className="bg-white p-7 rounded-3xl shadow-sm border border-gray-100">

          <p className="text-gray-500 text-sm">
            Villages Found
          </p>

          <h2 className="text-4xl font-bold text-indigo-600 mt-3">
            {villages.length}
          </h2>

        </div>

      </div>

      {/* =========================
         SEARCH SECTION
      ========================= */}

      <div className="px-10 mt-10">

        <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100">

          {/* SEARCH INPUT */}

          <div className="mb-6">

            <label className="block text-sm font-medium text-gray-600 mb-3">
              Search Village
            </label>

            <input
              type="text"
              placeholder="Type village name..."
              value={search}
              onChange={async (e) => {

                try {

                  const value = e.target.value;

                  setSearch(value);

                  if (value.length < 2) {

                    setVillages([]);

                    return;

                  }

                  const response = await fetch(
                    `http://localhost:3000/search?q=${value}`
                  );

                  const data = await response.json();

                  setVillages(data.data || []);

                } catch (error) {

                  console.log(error);

                }

              }}
              className="w-full bg-gray-50 border border-gray-200 rounded-2xl p-4 outline-none focus:ring-2 focus:ring-blue-500"
            />

          </div>

          {/* DROPDOWNS */}

          <div className="grid md:grid-cols-2 gap-6">

            {/* STATE */}

            <div>

              <label className="block text-sm font-medium text-gray-600 mb-3">
                Select State
              </label>

              <select
                className="w-full bg-gray-50 border border-gray-200 rounded-2xl p-4 outline-none focus:ring-2 focus:ring-blue-500"
                onChange={(e) => handleStateChange(e.target.value)}
              >

                <option>
                  Choose State
                </option>

                {states.map((state, index) => (

                  <option
                    key={index}
                    value={state.state_name}
                  >
                    {state.state_name}
                  </option>

                ))}

              </select>

            </div>

            {/* DISTRICT */}

            <div>

              <label className="block text-sm font-medium text-gray-600 mb-3">
                Select District
              </label>

              <select
                className="w-full bg-gray-50 border border-gray-200 rounded-2xl p-4 outline-none focus:ring-2 focus:ring-indigo-500"
                onChange={(e) => handleDistrictChange(e.target.value)}
              >

                <option>
                  Choose District
                </option>

                {districts.map((district, index) => (

                  <option
                    key={index}
                    value={district.district_name}
                  >
                    {district.district_name}
                  </option>

                ))}

              </select>

            </div>

          </div>

        </div>

      </div>

      {/* =========================
         ANALYTICS
      ========================= */}

      <div className="px-10 mt-10">

        <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100">

          <h2 className="text-2xl font-bold text-gray-800 mb-6">
            Platform Analytics
          </h2>

          <div style={{ width: "100%", height: 300 }}>

            <ResponsiveContainer>

              <BarChart data={chartData}>

                <XAxis dataKey="name" />

                <YAxis />

                <Tooltip />

                <Bar
                  dataKey="value"
                  radius={[10, 10, 0, 0]}
                />

              </BarChart>

            </ResponsiveContainer>

          </div>

        </div>

      </div>

      {/* =========================
         TABLE
      ========================= */}

      <div className="px-10 py-10">

        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">

          <div className="flex justify-between items-center p-8 border-b border-gray-100">

            <div>

              <h2 className="text-2xl font-bold text-gray-800">
                Village Records
              </h2>

              <p className="text-gray-500 mt-1">
                Real-time village dataset from PostgreSQL
              </p>

            </div>

            <div className="bg-indigo-50 text-indigo-700 px-5 py-3 rounded-2xl text-sm font-semibold">
              {villages.length} Records
            </div>

          </div>

          <div className="overflow-auto max-h-[500px]">

            <table className="w-full">

              <thead className="bg-gray-50 sticky top-0">

                <tr className="text-gray-600 text-sm">

                  <th className="text-left p-5 font-semibold">
                    Village Name
                  </th>

                  <th className="text-left p-5 font-semibold">
                    Village Code
                  </th>

                  <th className="text-left p-5 font-semibold">
                    District
                  </th>

                  <th className="text-left p-5 font-semibold">
                    State
                  </th>

                </tr>

              </thead>

              <tbody>

                {villages.map((village, index) => (

                  <tr
                    key={index}
                    className="border-t border-gray-100 hover:bg-blue-50 transition-all"
                  >

                    <td className="p-5 text-gray-700">
                      {village.village_name}
                    </td>

                    <td className="p-5 text-gray-500">
                      {village.village_code}
                    </td>

                    <td className="p-5 text-gray-500">
                      {village.district_name}
                    </td>

                    <td className="p-5 text-gray-500">
                      {village.state_name}
                    </td>

                  </tr>

                ))}

              </tbody>

            </table>

          </div>

        </div>

      </div>

    </div>

  );

}

export default App;