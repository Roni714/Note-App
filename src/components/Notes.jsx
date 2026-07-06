import React, { useState, useEffect } from 'react'
import { v4 as uuidv4 } from 'uuid'
import CreateNote from './CreateNote'
import Note from './Note'
import './Notes.css'

const Notes = () => {

  const [notes, setNotes] = useState(() => {
    const saved = localStorage.getItem("notes")
    return saved ? JSON.parse(saved) : []
  })

  const [inputText, setInputText] = useState('')
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('Study')

  useEffect(() => {
    localStorage.setItem('notes', JSON.stringify(notes))
  }, [notes])

  const saveHandler = () => {

    if (inputText.trim() === '') return

    const newNote = {
      id: uuidv4(),
      text: inputText,
      category: category,
      date: new Date().toLocaleString(),
      pinned: false
    }

    setNotes([newNote, ...notes])

    setInputText('')
    setCategory('📚 Study')
  }

  const deleteHandler = (id) => {
    setNotes(notes.filter((note) => note.id !== id))
  }

  const editHandler = (id, text) => {
    setInputText(text)
    setNotes(notes.filter((note) => note.id !== id))
  }

  const pinHandler = (id) => {

    const updatedNotes = notes.map((note) =>
      note.id === id
        ? { ...note, pinned: !note.pinned }
        : note
    )

    updatedNotes.sort((a, b) => b.pinned - a.pinned)

    setNotes(updatedNotes)
  }

  const filteredNotes = notes.filter(
    (note) =>
      note.text.toLowerCase().includes(search.toLowerCase()) ||
      note.category.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <>
      <div className="top-bar">

        <input
          type="text"
          placeholder="🔍 Search notes..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="search-box"
        />

        <button
          className="delete-all"
          onClick={() => setNotes([])}
        >
          Delete All
        </button>

      </div>

      <h3 className="count">
        Total Notes: {notes.length}
      </h3>

      <div className="notes">

        <CreateNote
          inputText={inputText}
          setInputText={setInputText}
          saveHandler={saveHandler}
          category={category}
          setCategory={setCategory}
        />

        {filteredNotes.map((note) => (
          <Note
            key={note.id}
            id={note.id}
            text={note.text}
            date={note.date}
            category={note.category}
            pinned={note.pinned}
            deleteHandler={deleteHandler}
            editHandler={editHandler}
            pinHandler={pinHandler}
          />
        ))}

      </div>
    </>
  )
}

export default Notes