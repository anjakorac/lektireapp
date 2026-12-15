function DetaljiLektire({ lektira, povratak, prijaviSe }) {
    const prosek = lektira.ocene && lektira.ocene.length > 0 
        ? (lektira.ocene.reduce((acc, curr) => acc + curr, 0) / lektira.ocene.length).toFixed(1) 
        : "5.0";

    return (
        <div className="card-detalji">
            <button className="btn btn-secondary mb-4" onClick={povratak} style={{ width: "fit-content" }}>
                Nazad na sve lektire
            </button>
            <div className="detalji-kontejner">
                <img
                    src={lektira.slika}
                    alt={lektira.naziv}
                    className="detalji-slika"
                />
                <div className="detalji-tekst">
                    <p style={{ margin: "0 0 5px 0" }}>Žanr: {lektira.kategorija}</p>
                    <p style={{ margin: "0 0 10px 0" }}>Autor: {lektira.autor}</p>
                    <h1 style={{ margin: "0 0 10px 0", fontSize: "32px" }}>{lektira.naziv}</h1>
                    <p style={{ fontSize: "16px", color: "#d4af37", fontWeight: "bold", marginBottom: "15px" }}>
                        ☆ {prosek} / 5.0 ({lektira.ocene ? lektira.ocene.length : 0} glasova čitalaca)
                    </p>
                    <p style={{ fontSize: "16px", lineHeight: "1.6", color: "#444" }}>{lektira.opis}</p>
                    <p style={{ margin: "15px 0" }}>Obim: {lektira.brojStrana}</p>
                    <p style={{ margin: "0 0 15px 0" }}>
                        <strong>Broj učenika koji su pročitali:</strong> {lektira.brojPrijavljenih}
                    </p>
                    <h2 style={{ fontSize: "20px", margin: "20px 0 10px 0" }}>Ključne teme:</h2>
                    <ul style={{ paddingLeft: "20px" }}>
                        {lektira.teme.map((tema, index) => (
                            <li key={index} style={{ marginBottom: "5px" }}>
                                {tema}
                            </li>
                        ))}
                    </ul>
                    <button
                        className="btn btn-primary mt-3"
                        onClick={prijaviSe}
                    >
                        Prijavi da si pročitao/la
                    </button>
                </div>
            </div>
        </div>
    );
}

export default DetaljiLektire;