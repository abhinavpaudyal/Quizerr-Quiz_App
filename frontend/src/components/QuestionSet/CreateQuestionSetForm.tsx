import axios from "axios";
import {
  FormProvider,
  useFieldArray,
  useForm,
  useFormContext,
} from "react-hook-form";

export interface QuestionSetForm {
  title: string;
  questions: {
    questionText: string;
    choices: { text: string; label: string; correctAnswer: boolean }[];
  }[];
}

function CreateQuestionSetForm() {
  const defaultValues: QuestionSetForm = {
    title: "",
    questions: [
      {
        questionText: "",
        choices: [],
      },
    ],
  };

  const methods = useForm<QuestionSetForm>({ defaultValues });
  const { handleSubmit, register } = methods;

  const onSubmitHandler = (data: QuestionSetForm) => {
    const accessToken = localStorage.getItem("accessToken");
    axios
      .post("http://localhost:3000/api/admin/questionset/create", data, {
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
      })
      .then(() => alert("Question Set Created Successfully"))
      .catch((err) => console.error(err));
  };

  return (
    <div className="main-container">
      <div className="form-layout">
        <h1 className="page-title">Create Question Set</h1>
        <FormProvider {...methods}>
          <form onSubmit={handleSubmit(onSubmitHandler)} className="profile-form">
            <div className="form-group">
              <label>Enter Title</label>
              <input
                {...register("title", { required: "Title is required" })}
                placeholder="Enter Title"
              />
            </div>
            <CreateQuestions />
            <div className="button-center">
              <button type="submit" className="action-button">
                Create Question Set
              </button>
            </div>
          </form>
        </FormProvider>
      </div>
    </div>
  );
}

function CreateQuestions() {
  const { register, control } = useFormContext<QuestionSetForm>();
  const { fields, append, remove } = useFieldArray({
    control,
    name: "questions",
  });

  return (
    <div className="questions-container">
      <h3 className="question-set-title">Questions</h3>
      {fields.map((field, index) => (
        <div key={field.id} className="question-card">
          <div className="form-group">
            <label>Question {index + 1}</label>
            <div className="input-group">
              <input
                {...register(`questions.${index}.questionText`, { required: true })}
                placeholder="Enter question text"
              />
              <button
                type="button"
                className="remove-button"
                onClick={() => remove(index)}
              >
                Remove Question
              </button>
            </div>
          </div>
          <CreateChoices questionIndex={index} />
        </div>
      ))}
      <div className="button-group">
        <button
          type="button"
          className="grey-button"
          onClick={() => append({ questionText: "", choices: [] })}
        >
          Add Question
        </button>
      </div>
    </div>
  );
}

function CreateChoices({ questionIndex }: { questionIndex: number }) {
  const { register, control } = useFormContext<QuestionSetForm>();
  const { fields, append, remove } = useFieldArray({
    control,
    name: `questions.${questionIndex}.choices`,
  });

  return (
    <div className="choices-container">
      <h4 className="question-count">Choices</h4>
      {fields.map((field, index) => (
        <div key={field.id} className="choice-row">
          <input
            type="checkbox"
            {...register(
              `questions.${questionIndex}.choices.${index}.correctAnswer`
            )}
          />
          <input
            {...register(`questions.${questionIndex}.choices.${index}.text`, {
              required: true,
            })}
            placeholder="Enter choice text"
          />
          <button
            type="button"
            className="remove-button"
            onClick={() => remove(index)}
          >
            Remove
          </button>
        </div>
      ))}
      <div className="button-group">
        <button
          type="button"
          className="red-button"
          onClick={() =>
            append({ text: "", label: fields.length.toString(), correctAnswer: false })
          }
        >
          Add Choice
        </button>
      </div>
    </div>
  );
}

export default CreateQuestionSetForm;
