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
    <form onSubmit={handleSubmit(onSubmit)}>
      <input {...register("title", { required: "Enter your title" })} />
      {errors.title && <p>{errors.title.message}</p>}
      <input {...register("text", { required: "Enter your text" })} />
      {errors.text && <p>{errors.text.message}</p>}
      <button type="button" onClick={onClose}>
        Cancel
      </button>
      <button type="submit">Save</button>
    </form>
  );
}
export default UpdateNoteForm;
