import data from "./data.json";
import "bootstrap/dist/css/bootstrap.min.css";
import { useState } from "react";

const Tile = ({ icon, name, description }) => {
  const [collapsed, setCollapsed] = useState(true);

  const toggle = () => setCollapsed(!collapsed);

  return (
    <div className="card p-2 m-2 w-48 shadow rounded-2xl">
      <img src={icon} alt={name} className="rounded mb-2" />
      <h5 className="font-bold text-center mb-2">{name}</h5>
      <button className="btn btn-primary btn-sm mb-2" onClick={toggle}>
        {collapsed ? "+" : "-"}
      </button>
      {!collapsed && (
        <p className="text-sm text-center">{description}</p>
      )}
    </div>
  );
};

const Viewer = () => {
  const [spells] = useState(data.spells);
  const [searchText, setSearchText] = useState("");

  const filtered = spells.filter((el) =>
    el.name.toLowerCase().includes(searchText.toLowerCase())
  );

  return (
    <div className="p-4">
      <input
        type="text"
        placeholder="Search spells..."
        className="form-control mb-3"
        value={searchText}
        onChange={(e) => setSearchText(e.target.value)}
      />

      <div className="d-flex flex-wrap">
        {filtered.map((element, index) => (
          <Tile
            key={index}
            icon={element.icon}
            name={element.name}
            description={element.description}
          />
        ))}
      </div>
    </div>
  );
};

export default Viewer;
