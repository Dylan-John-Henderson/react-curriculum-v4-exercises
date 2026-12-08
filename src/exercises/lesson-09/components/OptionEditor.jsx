import { useContext, useState } from 'react';
import { SurveyContext } from '../SurveyContext';
import styles from '../StudentWork.module.css';

// Option Editor Component - edit or delete one answer option
export function OptionEditor({ questionId, option, optionIndex, canDelete }) {
  const { dispatch } = useContext(SurveyContext);
  const [workingText, setWorkingText] = useState(option);

  const trimmedText = workingText.trim();
  const hasChanges = trimmedText !== option;

  const handleSave = () => {
    if (!trimmedText) return;
    dispatch({
      type: 'UPDATE_OPTION_TEXT',
      payload: { questionId, optionIndex, newText: trimmedText },
    });
  };

  const handleDelete = () => {
    dispatch({
      type: 'DELETE_OPTION_FROM_QUESTION',
      payload: { questionId, optionIndex },
    });
  };

  return (
    <li className={styles['option-item']}>
      <input
        type="text"
        value={workingText}
        onChange={(e) => setWorkingText(e.target.value)}
        onKeyUp={(e) => e.key === 'Enter' && hasChanges && handleSave()}
        className={styles['option-input']}
        aria-label={`Option ${optionIndex + 1}`}
      />
      <div className={styles['option-actions']}>
        <button
          type="button"
          onClick={handleSave}
          disabled={!trimmedText || !hasChanges}
          className={styles['option-edit-btn']}
        >
          Save
        </button>
        <button
          type="button"
          onClick={handleDelete}
          disabled={!canDelete}
          className={styles['option-delete-btn']}
          title={canDelete ? 'Delete option' : 'At least 2 options required'}
        >
          Delete
        </button>
      </div>
    </li>
  );
}
