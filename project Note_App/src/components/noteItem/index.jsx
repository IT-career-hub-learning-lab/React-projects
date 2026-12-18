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
    <li>
      <h2>{note.title}</h2>
      <p>{note.text}</p>
      <button onClick={() => setIsEditing(true)}>Edit</button>
      <button onClick={() => dispatch(removeNote(note.id))}>Delete</button>
    </li>
  );
}
export default NoteItem;
