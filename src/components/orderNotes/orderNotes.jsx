import { useEffect, useState } from "react";
import styles from "./orderNotes.module.scss";
import { useNavigate } from "react-router-dom";
import { createOrderNotes, getAllOrderNotes, removeOrderNotes, updateOrderNotes } from "./functionality.js";

const OrderNotes = ({ id, email, notesData, getAllNotes,returnOrderNumber }) => {

    const [state, setState] = useState({
        message: "",
        isLoading: false,
        newNote: "",
        notesData: [],
        isEdit: false,
        value:''
    });



    useEffect(() => {
        // getAllOrderNotes(id, setState);
    }, []);

    const handleAddNote = (e) => {
        if (e.key === "Enter" && state.newNote.trim() !== "") {
            const input = {
                name: email,
                message: state.newNote,
                returnOrderNumber:returnOrderNumber,
                orderId: id,
                creationDate: new Date().toLocaleString("en-US", {
                    month: "short",
                    day: "numeric",
                    hour: "2-digit",
                    minute: "2-digit",
                }),
            };

            console.log("input", input)

            createOrderNotes(input, id, setState, getAllNotes);
            setState((prev) => ({
                ...prev,
                // notesData: [...prev.notesData, input],
                newNote: "",
            }));
        }
    };

    const handleDeleteNote = (index, orderNoteId) => {
        // const updatedNotes = state.notesData.filter((_, i) => i !== index);
        // setState((prev) => ({ ...prev, notesData: updatedNotes }));

        
        removeOrderNotes(orderNoteId, id, setState, getAllNotes);
    };

    const handleEditNote = (index, updatedText) => {
        // const updatedNotes = notesData.map((note, i) =>
        //     i === index ? { ...note, message: updatedText } : note
        // );
        setState((prev) => ({ ...prev, value: updatedText, isEdit: true, editingIndex: index }));
    };

    const handleUpdateNote = (index, updatedText, orderNoteId) => {
        // const updatedNotes = state.notesData.map((note, i) =>
        //     i === index ? { ...note, message: updatedText } : note
        // );
        const input = { message: updatedText };
        updateOrderNotes(orderNoteId, input, id, setState,getAllNotes);
        

    };


    const handleEditNoteOptions = (index,message) => {
        setState((prev) => ({ ...prev, editingIndex: index, isEdit: true,value:message }));
    };

    return (
        <div>
            <div className={styles.notesContainer}>
                <h2 className={styles.notesTitle}>Notes</h2>
                <textarea
                    className={styles.noteInput}
                    placeholder="Add note and press enter to save..."
                    value={state.newNote}
                    onChange={(e) => setState((prev) => ({ ...prev, newNote: e.target.value }))}
                    onKeyDown={handleAddNote}
                />
                <ul className={styles.notesList}>
                    {notesData && notesData?.map((note, index) => (
                        <>
                            <li key={index} className={styles.noteItem}>
                                <span className={styles.email}>{note.name}</span>
                                <span className={styles.timestamp}>{note.creationDate}</span>

                                {(
                                 note.message !== 'received and payment completed' &&
                                 note.message !== 'Release the fulfillment order holds' &&
                                 note.message !== 'convert to exchange' &&
                                 note.message !== 'Refund is calculated' &&
                                 note.message !== 'Return Request Rejected' &&
                                 note.message !== 'Exchange Request Rejected' &&
                                 note.message !== 'Item marked as received' &&
                                 note.message !== 'create to exchange' &&
                                 note.message !== 'reverse shipment label created') && (

                                 <>
                                 <button
                                        className={styles.editButton}
                                        onClick={() => handleEditNoteOptions(index,note.message)}
                                    >
                                        ✎
                                    </button>

                                <button
                                    className={styles.deleteButton}
                                    onClick={() => handleDeleteNote(index, note._id)}
                                >
                                    🗑
                                </button>
                                </>
                                )}


                            </li>

                            {state?.editingIndex === index && state?.isEdit ? (
                                <div className={styles.flexUpdteInput}>
                                    <div className={styles.noteInputMessage}>
                                        <input
                                            type="text"
                                            value={state.value}
                                            onChange={(e) => handleEditNote(index, e.target.value)}
                                        />
                                    </div>
                                    <div className={styles.updateSubmit}>
                                        <button
                                            onClick={() => handleUpdateNote(index, state.value, note._id)}
                                            className={styles.updatedButton}
                                        >
                                            Update
                                        </button>
                                    </div>
                                </div>
                            ) : (
                                <span className={styles.message}>{note.message}</span>
                            )}

                        </>
                    ))}
                </ul>

            </div>
        </div>
    );
};

export default OrderNotes;
