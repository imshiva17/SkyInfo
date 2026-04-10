import { useEffect, useState } from "react";
import axios from "axios";
import io from "socket.io-client";

import { MapContainer, TileLayer, Marker, useMapEvents } from "react-leaflet";

import L from "leaflet";

delete L.Icon.Default.prototype._getIconUrl;

L.Icon.Default.mergeOptions({
  iconRetinaUrl: "https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon-2x.png",
  iconUrl: "https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon.png",
  shadowUrl: "https://unpkg.com/leaflet@1.7.1/dist/images/marker-shadow.png",
});

const socket = io("http://localhost:5000");

function ClickHandler({ setPosition }) {
  useMapEvents({
    click(e) {
      if (setPosition) setPosition(e.latlng);
    }
  });
  return null;
}

export default function MapComponent({ setPosition }) {
  const [panels, setPanels] = useState([]);
  const [users, setUsers] = useState({});

  
  useEffect(() => {
    axios.get("http://localhost:5000/api/panels")
      .then(res => setPanels(res.data));
  }, []);

 
  useEffect(() => {
    socket.on("allUsers", (data) => {
      setUsers(data);
    });

    socket.on("deadlineAlert", (data) => {
      alert(data.msg);
    });
  }, []);


  useEffect(() => {
    navigator.geolocation.watchPosition((pos) => {
      socket.emit("sendLocation", {
        lat: pos.coords.latitude,
        lng: pos.coords.longitude
      });
    });
  }, []);

  return (
    <MapContainer center={[23.2, 77.4]} zoom={5} style={{ height: "90vh" }}>
      <TileLayer url="https://tile.openstreetmap.org/{z}/{x}/{y}.png" />

      <ClickHandler setPosition={setPosition} />

      
      {panels.map(p => (
        <Marker key={p._id} position={[p.lat, p.lng]} />
      ))}

     
      {Object.values(users).map((u, i) => (
        <Marker key={i} position={[u.lat, u.lng]} />
      ))}
    </MapContainer>
  );
}