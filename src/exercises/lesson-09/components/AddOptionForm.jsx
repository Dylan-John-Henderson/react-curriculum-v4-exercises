import { useContext, useState } from 'react';
import { SurveyContext } from '../SurveyContext';
import styles from '../StudentWork.module.css';

// Add Option Form Component - adds a new option to an existing question
export function AddOptionForm({ questionId }) {
  const { dispatch } = useContext(SurveyContext);
  const [newOption, setNewOption] = useState('');

  const handleAdd = () => {
    if (!newOption.trim()) return;
    dispatch({
      type: 'ADD_OPTION_TO_QUESTION',
      payload: { questionId, optionText: newOption.trim() },
    });
    setNewOption('');
  };

  return (
    <div className={styles['add-option-row']}>
      <input
        type="text"
        value={newOption}
        onChange={(e) => setNewOption(e.target.value)}
        onKeyUp={(e) => e.key === 'Enter' && handleAdd()}
        placeholder="New option text..."
        className={styles['option-input']}
        aria-label="New option text"
      />
      <button
        type="button"
        onClick={handleAdd}
        disabled={!newOption.trim()}
        className={styles['add-option-btn']}
      >
        + Add Option
      </button>
    </div>
  );
}
