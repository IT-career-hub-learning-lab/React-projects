import styles from "./styles.module.css";
import { useSelector } from "react-redux";
import NoteItem from "../noteItem";

function NoteList() {
  const notes = useSelector((state) => state.notes);

  return (
    <ul className={styles.list}>
      {notes.map((note) => (
        <NoteItem key={note.id} note={note} />
      ))}
    </ul>
  );
}
export default NoteList;
