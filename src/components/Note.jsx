import React from 'react'

const Note = ({
  id,
  text,
  date,
  category,
  pinned,
  editHandler,
  deleteHandler,
  pinHandler
}) => {

  return (
    <div className={`note ${pinned ? 'pinned' : ''}`}>

      <div className="note-top">

        <span className="tag">
          {category}
        </span>

        <button
          className="pin-btn"
          onClick={() => pinHandler(id)}
        >
          {pinned ? '📌' : '📍'}
        </button>

      </div>

      <div className='note-body'>
        {text}
      </div>

      <small className="date">
        {date}
      </small>

      <div
        className='note_footer'
        style={{
          justifyContent: "flex-end",
          gap: "10px"
        }}
      >

        <button
          className='note_save'
          onClick={() => deleteHandler(id)}
        >
          Delete
        </button>

        <button
          className='note_save'
          onClick={() => editHandler(id, text)}
        >
          Edit
        </button>

      </div>

    </div>
  )
}

export default Note