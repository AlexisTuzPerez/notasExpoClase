import { createContext, useState } from 'react';

export const NotesContext = createContext();




//me la compliqué, en vez de usar un modal para añadir nota,  usé una página nueva
// Y en vez de usar un useState usé un contexto para comunicar las notas entre las páginas.

export function NotesProvider({ children }) {
    const [note, setNote] = useState([{
        id: "1",
        title: "Mi primera nota",
        done: false,
    }, {
        id: "2",
        title: "Mi segunda nota",
        done: false,
    }]);

    const handleAddNote = (nuevaNota) => {
        const newNote = {
            id: (note.length + 1).toString(),
            title: nuevaNota,
            done: false,
        };
        setNote([...note, newNote]);
    };

    const toggleNote = (id) => {
        setNote(note.map(n => n.id === id ? { ...n, done: !n.done } : n));
    };

    return (
        <NotesContext.Provider value={{ note, setNote, handleAddNote, toggleNote }}>
            {children}
        </NotesContext.Provider>
    );
}
