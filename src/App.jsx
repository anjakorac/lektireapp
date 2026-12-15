import { useState, useEffect } from "react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "./App.css";
import lektirePodaci from "./podaci/lektire";
import SveLektire from "./komponente/SveLektire";
import DetaljiLektire from "./komponente/DetaljiLektire";
import FormaZaPrijavu from "./komponente/FormaZaPrijavu";

function App() {
    const [lektire, setLektire] = useState(lektirePodaci);
    const [izabranaLektira, setIzabranaLektira] = useState(null);
    const [prikaziFormu, setPrikaziFormu] = useState(false);
    const [prikaziToast, setPrikaziToast] = useState(false);
    const [toastTekst, setToastTekst] = useState("");

    useEffect(() => {
        if (prikaziToast) {
            const timer = setTimeout(() => {
                setPrikaziToast(false);
            }, 3000);
            return () => clearTimeout(timer);
        }
    }, [prikaziToast]);

    function handleIzaberiLektiru(lektira) {
        setIzabranaLektira(lektira);
        setPrikaziFormu(false);
    }

    function handlePovratakNaListu() {
        setIzabranaLektira(null);
        setPrikaziFormu(false);
    }

    function handlePrijaviSe() {
        setPrikaziFormu(true);
    }

    function handlePovratakNaDetalje() {
        setPrikaziFormu(false);
    }

    function handlePotvrdiPrijavu(noviPodaci) {
        const novaOcena = Number(noviPodaci.ocena);

        setLektire(lektire.map(l => {
            if (l.id === izabranaLektira.id) {
                const postojeceOcene = l.ocene || [];
                const noveOcene = [...postojeceOcene, novaOcena];
                return { 
                    ...l, 
                    brojPrijavljenih: (l.brojPrijavljenih || 0) + 1,
                    ocene: noveOcene
                };
            }
            return l;
        }));

        const postojeceIzabraneOcene = izabranaLektira.ocene || [];
        const azuriranaLektira = {
            ...izabranaLektira,
            brojPrijavljenih: (izabranaLektira.brojPrijavljenih || 0) + 1,
            ocene: [...postojeceIzabraneOcene, novaOcena]
        };

        setIzabranaLektira(azuriranaLektira);
        setPrikaziFormu(false);
        setToastTekst(`Uspešno zabeleženo čitanje! Ocena: ${novaOcena} ⭐`);
        setPrikaziToast(true);
    }

    return (
        <div className="container">
            {prikaziToast && (
                <div className="toast-container">
                    <button className="toast-zatvori" onClick={() => setPrikaziToast(false)}>×</button>
                    <div className="toast-sadrzaj">
                        <span className="toast-ikonica">✓</span>
                        <span>{toastTekst}</span>
                    </div>
                    <div className="toast-progress"></div>
                </div>
            )}

            {prikaziFormu ? (
                <FormaZaPrijavu
                    lektira={izabranaLektira}
                    povratak={handlePovratakNaDetalje}
                    potvrdiPrijavu={handlePotvrdiPrijavu}
                />
            ) : izabranaLektira ? (
                <DetaljiLektire
                    lektira={izabranaLektira}
                    povratak={handlePovratakNaListu}
                    prijaviSe={handlePrijaviSe}
                />
            ) : (
                <SveLektire
                    lektire={lektire}
                    izabranaLektira={handleIzaberiLektiru}
                />
            )}
        </div>
    );
}

export default App;