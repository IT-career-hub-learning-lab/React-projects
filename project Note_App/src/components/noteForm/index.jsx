import styles from "./styles.module.css";
import { useForm } from "react-hook-form";
import { useDispatch } from "react-redux";
import { addNote } from "../../redux/actions";

function NoteForm() {
  const dispatch = useDispatch();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  function onSubmit(data) {
    dispatch(addNote(data.title, data.text));
    reset();
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit(onSubmit)}>
      <div className={styles.field}>
        <label htmlFor="title">Title</label>
        <input
          id="title"
          placeholder="Enter note title..."
          {...register("title", { required: "Enter your title" })}
        />
        {errors.title && <p className={styles.error}>{errors.title.message}</p>}
      </div>
      <div className={styles.field}>
        <label htmlFor="text">Text</label>
        <input
          id="text"
          placeholder="Enter note text..."
          {...register("text", { required: "Enter your text" })}
        />
        {errors.text && <p className={styles.error}>{errors.text.message}</p>}
      </div>
      <button className={styles.button}>Add Note</button>
    </form>
  );
}
export default NoteForm;
