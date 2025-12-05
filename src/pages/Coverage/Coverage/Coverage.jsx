import React, { useRef } from "react";
import { MapContainer, Marker, Popup, TileLayer } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import { useLoaderData } from "react-router";

const Coverage = () => {
  const position = [25.225, 89.875];
  const serviceCenters = useLoaderData();
    const mapRef = useRef(null)
//   console.log(serviceCenters);

  const handleLocation = (e) =>{
    e.preventDefault()
    const location = e.target.location.value
    console.log(location)
    const district = serviceCenters.find(c=>c.district.toLowerCase().includes(location.toLowerCase()));
    // console.log(district)
    if(district){
        const coord = [district.latitude,district.longitude]
        console.log(district,coord)
        // go to the location 
        mapRef.current.flyTo(coord)
    }

  }


  return (
    <div>
      <h2>We are available in 64 districts</h2>
      <form onSubmit={handleLocation}>
        <label className="input">
          <svg
            className="h-[1em] opacity-50"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
          >
            <g
              strokeLinejoin="round"
              strokeLinecap="round"
              strokeWidth="2.5"
              fill="none"
              stroke="currentColor"
            >
              <circle cx="11" cy="11" r="8"></circle>
              <path d="m21 21-4.3-4.3"></path>
            </g>
          </svg>
          <input 
          type="search" 
          className="grow"
          name="location" 
          placeholder="Search" />
          <kbd className="kbd kbd-sm">⌘</kbd>
          <kbd className="kbd kbd-sm">K</kbd>
        </label>
        
      </form>
      <div className="border w-full h-[800px]">
        <MapContainer
          center={position}
          zoom={14}
          scrollWheelZoom={false}
          className="h-[800px]"
          ref={mapRef} 
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          {serviceCenters.map((center, index) => (
            <Marker key={index} position={[center.latitude, center.longitude]}>
              <Popup>
                <strong>{center.district}</strong> <br />
                Service Area: {center.covered_area.join(", ")}
              </Popup>
            </Marker>
          ))}
        </MapContainer>
        ,
      </div>
    </div>
  );
};

export default Coverage;
