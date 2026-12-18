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
    <form onSubmit={handleSubmit(onSubmit)}>
      <input {...register("title", { required: "Enter your title" })} />
      {errors.title && <p>{errors.title.message}</p>}
      <input {...register("text", { required: "Enter your text" })} />
      {errors.text && <p>{errors.text.message}</p>}
      <button>Add Note</button>
    </form>
  );
}
export default NoteForm;
