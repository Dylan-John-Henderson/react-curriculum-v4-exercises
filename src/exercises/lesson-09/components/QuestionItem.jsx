import { useContext, useState } from 'react';
import { SurveyContext } from '../SurveyContext';
import { QUESTION_TYPES } from '../surveyReducer';
import { OptionEditor } from './OptionEditor';
import { AddOptionForm } from './AddOptionForm';
import styles from '../StudentWork.module.css';

// Minimum number of options a multiple-choice question must keep
const MIN_OPTIONS = 2;

// Question Item Component - shows a question with Edit and Delete controls
export function QuestionItem({ question }) {
  const [workingText, setWorkingText] = useState(question.question);
  const { state, dispatch } = useContext(SurveyContext);

  const isEditing = state.ui.editingQuestionId === question.id;
  const isMultipleChoice = question.type === QUESTION_TYPES.MULTIPLE_CHOICE;

  // Helper function to convert type to title case
  const formatQuestionType = (type) => {
    return type
      .split('-')
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join('-');
  };

  const startEditing = () => {
    // Pre-fill the form with the current question text
    setWorkingText(question.question);
    dispatch({
      type: 'SET_EDITING_QUESTION',
      payload: { questionId: question.id },
    });
  };

  const stopEditing = () => {
    setWorkingText(question.question);
    dispatch({
      type: 'SET_EDITING_QUESTION',
      payload: { questionId: null },
    });
  };

  // Edit button toggles between Edit and Cancel
  const handleEdit = () => {
    if (isEditing) {
      stopEditing();
    } else {
      startEditing();
    }
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (!workingText.trim()) return;
    dispatch({
      type: 'UPDATE_QUESTION_TEXT',
      payload: { id: question.id, newText: workingText.trim() },
    });
    dispatch({
      type: 'SET_EDITING_QUESTION',
      payload: { questionId: null },
    });
  };

  const handleDelete = () => {
    if (window.confirm('Are you sure you want to delete this question?')) {
      dispatch({
        type: 'DELETE_QUESTION',
        payload: { id: question.id },
      });
    }
  };

  return (
    <div className={styles['question-item']}>
      <div className={styles['question-header']}>
        <span className={styles['question-type']}>
          Question Type: {formatQuestionType(question.type)}
        </span>
        <div className={styles['question-actions']}>
          <button className={styles['edit-btn']} onClick={handleEdit}>
            {isEditing ? 'Cancel' : 'Edit'}
          </button>
          <button className={styles['delete-btn']} onClick={handleDelete}>
            Delete
          </button>
        </div>
      </div>

      <div className={styles['question-content']}>
        {isEditing ? (
          <form onSubmit={handleSave}>
            <input
              type="text"
              value={workingText}
              onChange={(e) => setWorkingText(e.target.value)}
              className={styles['question-input']}
              aria-label="Question text"
              autoFocus
            />
            <div className={styles['dialog-actions']}>
              <button
                type="submit"
                className={styles['save-btn']}
                disabled={!workingText.trim()}
              >
                Save
              </button>
              <button
                type="button"
                onClick={stopEditing}
                className={styles['cancel-btn']}
              >
                Cancel
              </button>
            </div>
          </form>
        ) : (
          <h3>{question.question}</h3>
        )}
      </div>

      {isMultipleChoice && (
        <div className={styles['options-section']}>
          <h4>Answer Options:</h4>
          <ul>
            {question.options.map((option, index) =>
              isEditing ? (
                <OptionEditor
                  // Remount when the option changes so the input shows the latest text
                  key={`${index}-${option}`}
                  questionId={question.id}
                  option={option}
                  optionIndex={index}
                  canDelete={question.options.length > MIN_OPTIONS}
                />
              ) : (
                <li key={index} className={styles['option-item']}>
                  <span className={styles['option-text']}>{option}</span>
                </li>
              )
            )}
          </ul>
          {isEditing && <AddOptionForm questionId={question.id} />}
        </div>
      )}
    </div>
  );
}
