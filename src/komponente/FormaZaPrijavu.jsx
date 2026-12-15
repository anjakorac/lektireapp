import { useState } from "react";

function FormaZaPrijavu({ lektira, povratak, potvrdiPrijavu }) {
    const [ime, setIme] = useState("");
    const [prezime, setPrezime] = useState("");
    const [email, setEmail] = useState("");
    const [ocena, setOcena] = useState("5");

    function posaljiFormu(e) {
        e.preventDefault();
        potvrdiPrijavu({
            ime: ime,
            prezime: prezime,
            email: email,
            ocena: ocena
        });
    }

    return (
        <div className="card-forma p-4 shadow" style={{ maxWidth: "700px", margin: "0 auto", textAlign: "left" }}>
            <button
                className="btn btn-secondary mb-4"
                onClick={povratak}
                style={{ width: "fit-content" }}
            >
                Nazad na detalje lektire
            </button>
            <h2>Evidencija čitanja lektire</h2>
            <p>
                Izabrana lektira: <strong>{lektira.naziv}</strong>
            </p>
            <form onSubmit={posaljiFormu}>
                <div className="mb-3">
                    <label htmlFor="ime" className="form-label">
                        Ime:
                    </label>
                    <input
                        id="ime"
                        type="text"
                        className="form-control"
                        placeholder="Unesite vaše ime"
                        value={ime}
                        onChange={(e) => setIme(e.target.value)}
                        required
                    />
                </div>
                <div className="mb-3">
                    <label htmlFor="prezime" className="form-label">
                        Prezime:
                    </label>
                    <input
                        id="prezime"
                        type="text"
                        className="form-control"
                        placeholder="Unesite vaše prezime"
                        value={prezime}
                        onChange={(e) => setPrezime(e.target.value)}
                        required
                    />
                </div>
                <div className="mb-3">
                    <label htmlFor="email" className="form-label">
                        Email adresa:
                    </label>
                    <input
                        id="email"
                        type="email"
                        className="form-control"
                        placeholder="Unesite email adresu"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />
                </div>
                <div className="mb-3">
                    <label htmlFor="ocena" className="form-label">
                        Ocena lektire (Recenzija):
                    </label>
                    <select
                        id="ocena"
                        className="form-control"
                        value={ocena}
                        onChange={(e) => setOcena(e.target.value)}
                    >
                        <option value="5">☆☆☆☆☆ (5 - Odlično)</option>
                        <option value="4">☆☆☆☆ (4 - Vrlo dobro)</option>
                        <option value="3">☆☆☆ (3 - Dobro)</option>
                        <option value="2">☆☆ (2 - Dovoljno)</option>
                        <option value="1">☆ (1 - Nedovoljno)</option>
                    </select>
                </div>
                <button
                    type="submit"
                    className="btn btn-success mt-3"
                >
                    Potvrdi unos
                </button>
            </form>
        </div>
    );
}

export default FormaZaPrijavu;