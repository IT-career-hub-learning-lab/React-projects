import styles from "./styles.module.css";
import { useForm } from "react-hook-form";
import { useDispatch } from "react-redux";
import { updateNote } from "../../redux/actions";

function UpdateNoteForm({ note, onClose }) {
  const dispatch = useDispatch();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({ defaultValues: { title: note.title, text: note.text } });

  function onSubmit(data) {
    dispatch(updateNote(note.id, data.title, data.text));
    onClose();
  }

  return (
    <div className={styles.overlay}>
      <form className={styles.modal} onSubmit={handleSubmit(onSubmit)}>
        <button type="button" className={styles.close} onClick={onClose}>
          ×
        </button>
        <h2 className={styles.heading}>Edit Note</h2>

        <div className={styles.field}>
          <label htmlFor="edit-title">Title</label>
          <input
            id="edit-title"
            {...register("title", { required: "Enter your title" })}
          />
          {errors.title && (
            <p className={styles.error}>{errors.title.message}</p>
          )}
        </div>

        <div className={styles.field}>
          <label htmlFor="edit-text">Text</label>
          <textarea
            id="edit-text"
            rows="4"
            {...register("text", { required: "Enter your text" })}
          />
          {errors.text && <p className={styles.error}>{errors.text.message}</p>}
        </div>

        <div className={styles.actions}>
          <button type="button" className={styles.cancel} onClick={onClose}>
            Cancel
          </button>
          <button type="submit" className={styles.save}>
            Save
          </button>
        </div>
      </form>
    </div>
  );
}
export default UpdateNoteForm;
