import { useEffect, useState } from "react";
import api from "../services/api";

function Adherents() {

  const [adherents, setAdherents] = useState([]);

  const [nom, setNom] = useState("");
  const [email, setEmail] = useState("");
  const [telephone, setTelephone] = useState("");

  const [editId, setEditId] = useState(null);

  const getAdherents = async () => {
    const res = await api.get("/adherents");
    setAdherents(res.data);
  };

  const ajouter = async (e) => {
    e.preventDefault();

    await api.post("/adherents", {
      nom,
      email,
      telephone
    });

    setNom("");
    setEmail("");
    setTelephone("");

    getAdherents();
  };

  const supprimer = async (id) => {
    await api.delete(`/adherents/${id}`);
    getAdherents();
  };

  const startEdit = (a) => {
    setEditId(a.id);
    setNom(a.nom);
    setEmail(a.email);
    setTelephone(a.telephone);
  };

  const update = async (e) => {
    e.preventDefault();

    await api.put(`/adherents/${editId}`, {
      nom,
      email,
      telephone
    });

    setEditId(null);
    setNom("");
    setEmail("");
    setTelephone("");

    getAdherents();
  };

  useEffect(() => {
    getAdherents();
  }, []);

  return (
    <div className="container mt-3">

      <h2>👥 Adhérents</h2>

      <form onSubmit={editId ? update : ajouter} className="mb-3">

        <input className="form-control mb-2"
          placeholder="Nom"
          value={nom}
          onChange={(e) => setNom(e.target.value)}
        />

        <input className="form-control mb-2"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input className="form-control mb-2"
          placeholder="Téléphone"
          value={telephone}
          onChange={(e) => setTelephone(e.target.value)}
        />

        <button className="btn btn-primary">
          {editId ? "Modifier" : "Ajouter"}
        </button>

      </form>

      <table className="table table-bordered">
        <thead className="table-dark">
          <tr>
            <th>ID</th>
            <th>Nom</th>
            <th>Email</th>
            <th>Téléphone</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {adherents.map(a => (
            <tr key={a.id}>
              <td>{a.id}</td>
              <td>{a.nom}</td>
              <td>{a.email}</td>
              <td>{a.telephone}</td>
              <td>
                <button onClick={() => startEdit(a)} className="btn btn-warning btn-sm me-2">
                  Modifier
                </button>

                <button onClick={() => supprimer(a.id)} className="btn btn-danger btn-sm">
                  Supprimer
                </button>
              </td>
            </tr>
          ))}
        </tbody>

      </table>

    </div>
  );
}

export default Adherents;