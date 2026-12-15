function KarticaLektire({ lektira, izabranaLektira }) {
    const oceneNiz = lektira.ocene && lektira.ocene.length > 0 ? lektira.ocene : [5];
    const prosek = (oceneNiz.reduce((acc, curr) => acc + curr, 0) / oceneNiz.length).toFixed(1);

    return (
        <div className="card">
            <img 
                src={lektira.slika} 
                alt={lektira.naziv} 
                className="card-img-top"
                style={{ height: "200px", objectFit: "cover", width: "100%" }}
            />
            <div className="card-body">
                <p>Žanr: {lektira.kategorija}</p>
                <h3>{lektira.naziv}</h3>
                <p>Autor: {lektira.autor}</p>
                <p>Obim: {lektira.brojStrana}</p>
                <p>Prosečna ocena: ☆ {prosek} ({oceneNiz.length} ocena)</p>
                <button
                    className="btn btn-primary"
                    onClick={() => izabranaLektira(lektira)}
                >
                    Detalji lektire
                </button>
            </div>
        </div>
    );
}

export default KarticaLektire;