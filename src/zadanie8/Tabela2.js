
import "bootstrap/dist/css/bootstrap.min.css";
import { useState } from "react";

function Tabela2() {
  const [selected, setSelected] = useState("");
  const [data, setData] = useState([]);
  const [sortField, setSortField] = useState("");
  const [sortAsc, setSortAsc] = useState(true);

  const loadData = async (plik) => {
    const response = await fetch(`./${plik}.json`);
    const json = await response.json();
    setData(Array.isArray(json) ? json : [json]); 
  };

  const handleSort = (field) => {
    const sorted = [...data].sort((a, b) => 
      a[field] > b[field] ? 1 : -1
    );

    if (sortField === field && sortAsc) sorted.reverse();

    setSortField(field);
    setSortAsc(!sortAsc);
    setData(sorted);
  };

  return (
    <div className="container mt-4">

      <h3 className="mb-3">Co chcesz wyświetlić?</h3>
      <div className="mb-3 d-flex gap-2">
        <button className="btn btn-primary" onClick={() => { setSelected("buisness"); loadData("buisness") }}>Business</button>
        <button className="btn btn-success" onClick={() => { setSelected("cars"); loadData("cars") }}>Cars</button>
        <button className="btn btn-warning" onClick={() => { setSelected("players"); loadData("players") }}>Players</button>
      </div>

      {data.length > 0 && (
        <table className="table table-striped table-bordered">
          <thead>
            <tr>
              {Object.keys(data[0]).map((key) => (
                <th key={key} onClick={() => handleSort(key)} style={{cursor:"pointer"}}>
                  {key} {sortField === key ? (sortAsc ? "ASC" : "DESC") : ""}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {data.map((row, idx) => (
              <tr key={idx}>
                {Object.keys(row).map((key) => (
                  <td key={key}>
                    {String(row[key]).slice(0,200)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      )}

    </div>
  );
}

export default Tabela2;
