"use client";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";


export default function Map({ position, center, children }) {
  return (
    <>
      <MapContainer
        className="w-full h-[300px] rounded-xl"
        center={center}
        zoom={14}
        scrollWheelZoom={true}
      >
        <TileLayer
          attribution='&copy; <a href="https://jiawaz-digital.bantaco.ir/wp-content/uploads/2024/09/logo.webp">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <Marker position={position} >
          <Popup>Techno Shop</Popup>
        </Marker>
      </MapContainer>
      <div className="m-2.5 top-2 right-2 w-[200px] bg-white z-[999] absolute shadow-[0_0_10px_0_rgba(0,0,0,0.5)]">{children}</div>
    </>
  );
}
