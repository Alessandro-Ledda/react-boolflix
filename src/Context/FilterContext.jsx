import { createContext, useContext, useState } from "react";

// CREAZIONE CONTESTO
const FilterContext = createContext();

// richiamo endpoint di riferimento(film) per la prima chiamata ajax
const endpointFilm = import.meta.env.vite_url;

// richiamo endpoint di riferimento(serie tv) per seconda chiamata ajax
const endpointSerie = import.meta.env.vite_url;

// importo axios per le chiamate
import axios from "axios";

function FilterProvider({ children }) {
    // contenuto funzione var stato, useeffect, chiamata ecc
    const [filter, useFilter] = useState(null);

    return (
        <FilterContext.Provider
            value={{
                // valori che restituisce filtercontext
            }}
        >
            {children}
        </FilterContext.Provider>
    );
}

// definiamo hook per consumare il contesto
function useFilter() {
    const context = useContext(FilterContext);
    return context
}

// export provaider e hook
export { FilterProvider, useFilter }