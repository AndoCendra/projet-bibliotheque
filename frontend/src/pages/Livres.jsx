import { useEffect, useState } from "react";
import api from "../services/api";

function Livres() {

  const [livres, setLivres] = useState([]);

  const [titre, setTitre] = useState("");
  const [auteur, setAuteur] = useState("");
  const [isbn, setIsbn] = useState("");

  const [editId, setEditId] = useState(null);

  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [selectedId, setSelectedId] = useState(null);

  // GET
  const getLivres = async () => {
    try {
      const res = await api.get("/livres");
      setLivres(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  // ADD
  const ajouterLivre = async (e) => {
    e.preventDefault();

    try {
      await api.post("/livres", {
        titre,
        auteur,
        isbn
      });

      setTitre("");
      setAuteur("");
      setIsbn("");

      getLivres();

    } catch (error) {
      console.log(error);
    }
  };

  // OPEN DELETE MODAL
  const confirmDelete = (id) => {
    setSelectedId(id);
    setShowDeleteModal(true);
  };

  // DELETE
  const deleteLivre = async () => {
    try {
      await api.delete(`/livres/${selectedId}`);
      setShowDeleteModal(false);
      getLivres();
    } catch (error) {
      console.log(error);
    }
  };

  // OPEN EDIT MODAL
  const openEditModal = (livre) => {
    setEditId(livre.id);
    setTitre(livre.titre);
    setAuteur(livre.auteur);
    setIsbn(livre.isbn);
    setShowEditModal(true);
  };

  // UPDATE
  const updateLivre = async (e) => {
    e.preventDefault();

    try {
      await api.put(`/livres/${editId}`, {
        titre,
        auteur,
        isbn
      });

      setShowEditModal(false);
      setEditId(null);

      getLivres();

    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getLivres();
  }, []);

  return (
    <div className="container mt-3">

      <h2>📚 Liste des Livres</h2>

      {/* FORM ADD */}
      <form onSubmit={ajouterLivre} className="mb-3">

        <input
          className="form-control mb-2"
          placeholder="Titre"
          value={titre}
          onChange={(e) => setTitre(e.target.value)}
        />

        <input
          className="form-control mb-2"
          placeholder="Auteur"
          value={auteur}
          onChange={(e) => setAuteur(e.target.value)}
        />

        <input
          className="form-control mb-2"
          placeholder="ISBN"
          value={isbn}
          onChange={(e) => setIsbn(e.target.value)}
        />

        <button className="btn btn-primary">
          Ajouter
        </button>

      </form>

      {/* TABLE */}
      <table className="table table-bordered">
        <thead className="table-dark">
          <tr>
            <th>ID</th>
            <th>Titre</th>
            <th>Auteur</th>
            <th>ISBN</th>
            <th>Disponible</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {livres.map((livre) => (
            <tr key={livre.id}>
              <td>{livre.id}</td>
              <td>{livre.titre}</td>
              <td>{livre.auteur}</td>
              <td>{livre.isbn}</td>
              <td>{livre.disponible ? "Oui" : "Non"}</td>

              <td>
                <button
                  className="btn btn-warning btn-sm me-2"
                  onClick={() => openEditModal(livre)}
                >
                  Modifier
                </button>

                <button
                  className="btn btn-danger btn-sm"
                  onClick={() => confirmDelete(livre.id)}
                >
                  Supprimer
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* ================= DELETE MODAL ================= */}
      {showDeleteModal && (
        <>
          <div className="modal-backdrop-custom"></div>

          <div className="modal show d-block">
            <div className="modal-dialog">
              <div className="modal-content">

                <div className="modal-header">
                  <h5>Confirmation</h5>
                </div>

                <div className="modal-body">
                  <p>❗ Tena ho esorina ve ity livre ity?</p>
                </div>

                <div className="modal-footer">
                  <button
                    className="btn btn-secondary"
                    onClick={() => setShowDeleteModal(false)}
                  >
                    Annuler
                  </button>

                  <button
                    className="btn btn-danger"
                    onClick={deleteLivre}
                  >
                    Supprimer
                  </button>
                </div>

              </div>
            </div>
          </div>
        </>
      )}

      {/* ================= EDIT MODAL ================= */}
      {showEditModal && (
        <>
          <div className="modal-backdrop-custom"></div>

          <div className="modal show d-block">
            <div className="modal-dialog">
              <div className="modal-content">

                <div className="modal-header">
                  <h5>Modifier Livre</h5>
                </div>

                <div className="modal-body">

                  <form onSubmit={updateLivre}>

                    <input
                      className="form-control mb-2"
                      value={titre}
                      onChange={(e) => setTitre(e.target.value)}
                      placeholder="Titre"
                    />

                    <input
                      className="form-control mb-2"
                      value={auteur}
                      onChange={(e) => setAuteur(e.target.value)}
                      placeholder="Auteur"
                    />

                    <input
                      className="form-control mb-2"
                      value={isbn}
                      onChange={(e) => setIsbn(e.target.value)}
                      placeholder="ISBN"
                    />

                    <button className="btn btn-primary w-100">
                      Sauvegarder
                    </button>

                  </form>

                </div>

                <div className="modal-footer">
                  <button
                    className="btn btn-secondary"
                    onClick={() => setShowEditModal(false)}
                  >
                    Fermer
                  </button>
                </div>

              </div>
            </div>
          </div>
        </>
      )}

    </div>
  );
}

export default Livres;