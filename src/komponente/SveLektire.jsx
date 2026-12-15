import { useState } from "react";
import KarticaLektire from "./KarticaLektire";

function SveLektire({ lektire, izabranaLektira }) {
    const [izabraniZanr, IzaberiZanr] = useState("Svi");

    const zanrovi = ["Svi", ...new Set(lektire.map(l => l.kategorija))];

    const filtriraneLektire = izabraniZanr === "Svi" 
        ? lektire 
        : lektire.filter(l => l.kategorija === izabraniZanr);

    return (
        <div>
            <div className="text-center">
                <h1>Lektire</h1>
                <p>Dobro došli u vaš kutak za lektire! Izaberite knjigu i pogledajte detalje.</p>
            </div>

            <div className="glavni-layout">
                <div className="filter-sidebar">
                    <h3>Izaberi žanr:</h3>
                    {zanrovi.map((zanr, index) => (
                        <button
                            key={index}
                            className={izabraniZanr === zanr ? "aktivan" : ""}
                            onClick={() => IzaberiZanr(zanr)}
                        >
                            {zanr}
                        </button>
                    ))}
                </div>

                <div className="sadrzaj-kartica">
                    <h2 className="mb-4">Dostupne lektire:</h2>
                    <div className="lista-lektira">
                        {filtriraneLektire.map((lektira) => (
                            <KarticaLektire
                                key={lektira.id}
                                lektira={lektira}
                                izabranaLektira={izabranaLektira}
                            />
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}

export default SveLektire;