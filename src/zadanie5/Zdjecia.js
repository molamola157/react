import { useState } from "react";
import 'bootstrap/dist/css/bootstrap.min.css';

export default function Zdjecia() {
  const initialPhotos = [
    { id: 0, alt: "Mak", filename: "obraz1.jpg", category: 1, downloads: 35 },
    { id: 1, alt: "Bukiet", filename: "obraz2.jpg", category: 1, downloads: 43 },
    { id: 2, alt: "Dalmatyńczyk", filename: "obraz3.jpg", category: 2, downloads: 2 },
    { id: 3, alt: "Świnka morska", filename: "obraz4.jpg", category: 2, downloads: 53 },
    { id: 4, alt: "Rotwailer", filename: "obraz5.jpg", category: 2, downloads: 43 },
    { id: 5, alt: "Audi", filename: "obraz6.jpg", category: 3, downloads: 11 },
    { id: 6, alt: "Kotki", filename: "obraz7.jpg", category: 2, downloads: 22 },
    { id: 7, alt: "Róża", filename: "obraz8.jpg", category: 1, downloads: 33 },
    { id: 8, alt: "Świnka morska", filename: "obraz9.jpg", category: 2, downloads: 123 },
    { id: 9, alt: "Foksterier", filename: "obraz10.jpg", category: 2, downloads: 22 },
    { id: 10, alt: "Szczeniak", filename: "obraz11.jpg", category: 2, downloads: 12 },
    { id: 11, alt: "Garbus", filename: "obraz12.jpg", category: 3, downloads: 321 }
  ];

  const [photos, setPhotos] = useState(initialPhotos);
  const [showFlowers, setShowFlowers] = useState(true);
  const [showAnimals, setShowAnimals] = useState(true);
  const [showCars, setShowCars] = useState(true);

  const filteredPhotos = photos.filter((p) => {
    if (p.category === 1 && showFlowers) return true;
    if (p.category === 2 && showAnimals) return true;
    if (p.category === 3 && showCars) return true;
    return false;
  });

  const handleDownload = (id) => {
    const updated = photos.map((p) =>
      p.id === id ? { ...p, downloads: p.downloads + 1 } : p
    );
    setPhotos(updated);
  };

  return (
    <div className="container py-4">
      <h1 className="mb-3">Kategorie zdjęć</h1>

      <div className="mb-4 d-flex gap-4">
        <div className="form-check form-switch">
          <input
            className="form-check-input"
            type="checkbox"
            checked={showFlowers}
            onChange={() => setShowFlowers(!showFlowers)}
            id="flowersCheck"
          />
          <label className="form-check-label" htmlFor="flowersCheck">
            Kwiaty
          </label>
        </div>

        <div className="form-check form-switch">
          <input
            className="form-check-input"
            type="checkbox"
            checked={showAnimals}
            onChange={() => setShowAnimals(!showAnimals)}
            id="animalsCheck"
          />
          <label className="form-check-label" htmlFor="animalsCheck">
            Zwierzęta
          </label>
        </div>

        <div className="form-check form-switch">
          <input
            className="form-check-input"
            type="checkbox"
            checked={showCars}
            onChange={() => setShowCars(!showCars)}
            id="carsCheck"
          />
          <label className="form-check-label" htmlFor="carsCheck">
            Samochody
          </label>
        </div>
      </div>

      <div className="row g-4">
        {filteredPhotos.map((p) => (
          <div key={p.id} className="col-sm-6 col-md-4 col-lg-3">
            <div className="card h-100 shadow-sm">
              <img
                src={`dane/${p.filename}`}
                alt={p.alt}
                className="card-img-top"
              />
              <div className="card-body">
                <h5 className="card-title">Pobrań: {p.downloads}</h5>
                <button
                  onClick={() => handleDownload(p.id)}
                  className="btn btn-success"
                >
                  Pobierz
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
