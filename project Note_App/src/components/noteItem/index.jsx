import styles from "./styles.module.css";
import { useDispatch } from "react-redux";
import { removeNote } from "../../redux/actions";
import { useState } from "react";
import UpdateNoteForm from "../updateNoteForm";

function NoteItem({ note }) {
  const dispatch = useDispatch();
  const [isEditing, setIsEditing] = useState(false);

  if (isEditing) {
    return (
      <li>
        <UpdateNoteForm note={note} onClose={() => setIsEditing(false)} />
      </li>
    );
  }

  return (
    <li className={styles.item}>
      <div className={styles.content}>
        <h2 className={styles.title}>{note.title}</h2>
        <p className={styles.text}>{note.text}</p>
      </div>
      <div className={styles.actions}>
        <button
          className={`${styles.button} ${styles.edit}`}
          onClick={() => setIsEditing(true)}
        >
          Edit
        </button>
        <button
          className={`${styles.button} ${styles.delete}`}
          onClick={() => dispatch(removeNote(note.id))}
        >
          Delete
        </button>
      </div>
    </li>
  );
}
export default NoteItem;
