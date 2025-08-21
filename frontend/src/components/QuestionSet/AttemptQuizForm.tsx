import React, { useState } from "react";
import type { IAttempQuestionForm } from "../../pages/QuestionSet/AttemptQuizPage";
import {
  FormProvider,
  useFieldArray,
  useForm,
  useFormContext,
} from "react-hook-form";
import axios from "axios";

// ... (interfaces remain the same)

function AttemptQuizForm({
  questionSet,
}: {
  questionSet: IAttempQuestionForm;
}) {
  const [result, setResult] = useState(null);
  const methods = useForm({ defaultValues: questionSet });

  const onSubmitHandler = (data: IAttempQuestionForm) => {
    const accessToken = localStorage.getItem("accessToken");
    const finalData = {
      questionSet: data._id,
      responses: data.questions.map((q) => ({
        questionId: q._id,
        selectedChoiceIds: q.choices
          .filter((c) => c.selected)
          .map((c) => c._id),
      })),
    };
    axios
      .post("http://localhost:3000/api/questions/answer/attempt", finalData, {
        headers: { Authorization: `Bearer ${accessToken}` },
      })
      .then((res) => setResult(res.data.data));
  };

  if (result) {
    return (
      <div className="form-layout">
        <h2 className="page-title">Quiz Result</h2>
        <p>
          Your Score is {result.score || 0} out of {result.total || 0}.
        </p>
      </div>
    );
  }

  return (
    <div className="form-layout" style={{ maxWidth: "800px" }}>
      <FormProvider {...methods}>
        <form onSubmit={methods.handleSubmit(onSubmitHandler)}>
          <h1 className="page-title">{questionSet.title}</h1>
          <CreateQuestions />
          <div className="button-center">
            <button type="submit" className="grey-button">
              Submit Answers
            </button>
          </div>
        </form>
      </FormProvider>
    </div>
  );
}

function CreateQuestions() {
  const { control } = useFormContext<IAttempQuestionForm>();
  const { fields } = useFieldArray({ control, name: "questions" });

  return (
    <div>
      {fields.map((field, index) => (
        <div key={field.id} className="question-card">
          <p>
            <strong>{field.questionText}</strong>
          </p>
          <CreateChoices questionIndex={index} />
        </div>
      ))}
    </div>
  );
}

function CreateChoices({ questionIndex }) {
  const { control, register } = useFormContext<IAttempQuestionForm>();
  const { fields } = useFieldArray({
    control,
    name: `questions.${questionIndex}.choices`,
  });

  return (
    <div className="choices-list">
      {fields.map((field, index) => (
        <div key={field.id} className="choice-row">
          <input
            type="checkbox"
            {...register(
              `questions.${questionIndex}.choices.${index}.selected`
            )}
          />
          <p>{field.text}</p>
        </div>
      ))}
    </div>
  );
}

export default AttemptQuizForm;
