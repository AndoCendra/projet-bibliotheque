import { useEffect, useState } from "react";
import api from "../services/api";

function Emprunts() {

  const [emprunts, setEmprunts] = useState([]);

  const [livreId, setLivreId] = useState("");
  const [adherentId, setAdherentId] = useState("");

  const getEmprunts = async () => {
    const res = await api.get("/emprunt");
    setEmprunts(res.data);
  };

  const emprunter = async (e) => {
    e.preventDefault();

    await api.post("/emprunt", {
      livreId,
      adherentId
    });

    setLivreId("");
    setAdherentId("");

    getEmprunts();
  };

  const retour = async (id) => {
    await api.put(`/emprunt/return/${id}`);
    getEmprunts();
  };

  useEffect(() => {
    getEmprunts();
  }, []);

  return (
    <div className="container mt-3">

      <h2>📖 Emprunts</h2>

      <form onSubmit={emprunter} className="mb-3">

        <input className="form-control mb-2"
          placeholder="Livre ID"
          value={livreId}
          onChange={(e) => setLivreId(e.target.value)}
        />

        <input className="form-control mb-2"
          placeholder="Adhérent ID"
          value={adherentId}
          onChange={(e) => setAdherentId(e.target.value)}
        />

        <button className="btn btn-primary">
          Emprunter
        </button>

      </form>

      <table className="table table-bordered">

        <thead className="table-dark">
          <tr>
            <th>ID</th>
            <th>Livre</th>
            <th>Adhérent</th>
            <th>Date Emprunt</th>
            <th>Date Retour</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {emprunts.map(e => (
            <tr key={e.id}>
              <td>{e.id}</td>
              <td>{e.livreId}</td>
              <td>{e.adherentId}</td>
              <td>{e.dateEmprunt}</td>
              <td>{e.dateRetour || "En cours"}</td>
              <td>
                {!e.dateRetour && (
                  <button
                    onClick={() => retour(e.id)}
                    className="btn btn-success btn-sm"
                  >
                    Retour
                  </button>
                )}
              </td>
            </tr>
          ))}
        </tbody>

      </table>

    </div>
  );
}

export default Emprunts;