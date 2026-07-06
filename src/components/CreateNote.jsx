import React from "react";

const CreateNote = ({
  inputText,
  setInputText,
  saveHandler,
  category,
  setCategory,
}) => {
  const char = 100;
  const charLimit = char - inputText.length;

  return (
    <div className="note">
      <select
        className="category-select"
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      >
        <option value="Study">📚 Study</option>
        <option value="Food">🍔 Food</option>
        <option value="Travel">✈️ Travel</option>
        <option value="Shopping">🛒 Shopping</option>
      </select>

      <textarea
        cols={10}
        rows={5}
        placeholder="Type your note..."
        value={inputText}
        onChange={(e) => setInputText(e.target.value)}
        maxLength={100}
      />

      <div className="note_footer">
        <span className="label">{charLimit} Left</span>

        <button className="note_save" onClick={saveHandler}>
          Save
        </button>
      </div>
    </div>
  );
};

export default CreateNote;
