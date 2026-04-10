import { useState } from "react";
import axios from "axios";
import MapComponent from "../components/MapComponent";

export default function Admin() {
  const [position, setPosition] = useState(null);

  const addPanel = async () => {
    if (!position) return alert("Click on map");

    await axios.post("http://localhost:5000/api/panels",
      {
        name: "Panel",
        lat: position.lat,
        lng: position.lng
      },
      {
        headers: {
          Authorization: localStorage.getItem("token")
        }
      }
    );

    alert("Panel Added");
  };

  return (
    <div>
      <h2>Admin Dashboard</h2>
      <button onClick={addPanel}>Add Panel</button>

      <MapComponent setPosition={setPosition} />
    </div>
  );
}