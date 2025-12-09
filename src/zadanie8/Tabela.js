import { useState } from "react";
import data1 from "./buisness.json";
import data2 from "./cars.json";
import data3 from "./players.json";
import "bootstrap/dist/css/bootstrap.min.css";

function Tabela() {
  const [data, ustawDane] = useState([]);
  const [poleZmieniane, ustawPole] = useState("");
  const [Asc, czyRosnace] = useState(true);

  const Wczytaj = (type) => {
    if (type === "business") ustawDane(Array.isArray(data1) ? data1 : [data1]);
    if (type === "cars") ustawDane(Array.isArray(data2) ? data2 : [data2]);
    if (type === "players") ustawDane(Array.isArray(data3) ? data3 : [data3]);
  };

  const SortySorty = (pole) => {
    const danePosortowane = [...data].sort((a, b) => (a[pole] > b[pole] ? 1 : -1));
    if (poleZmieniane === pole && Asc) danePosortowane.reverse();
    ustawPole(pole);
    czyRosnace(!Asc);
    ustawDane(danePosortowane);
  };

  return (
    <div className="container-fluid ml-0 mt-3" >

      <h3 className="mb-3">Co wyświetlisz?</h3>
      <div className="mb-3 d-flex gap-1">
        <button className="btn btn-primary" onClick={() => Wczytaj("business")}>Business</button>
        <button className="btn btn-success" onClick={() => Wczytaj("cars")}>Cars</button>
        <button className="btn btn-warning" onClick={() => Wczytaj("players")}>Players</button>
      </div>

      {data.length > 0 && (
        <table className="table table-striped table-bordered">
          <thead>
            <tr>
              {Object.keys(data[0]).map((key) => (
                <th key={key} style={{ cursor: "pointer" }} onClick={() => SortySorty(key)}>
                  {key} {poleZmieniane === key ? (Asc ? "ASC" : "DESC") : ""}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {data.map((row, i) => (
              <tr key={i}>
                {Object.keys(row).map((key) => (
                  <td key={key}>
                  {key === "image" || key === "avatar" || key === "icon" ? (
                    <img class="img-fluid w-100 h-100"
                      src={row[key]}
                    />
                  ) : key === "website" ? (
                    <a href={row[key]} target="_blank" rel="noopener noreferrer">Link</a>
                  ) : (
                    String(row[key])
                  )}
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

export default Tabela;
