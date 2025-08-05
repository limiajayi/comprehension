import React, { useState } from "react"
import ReactQuill from "react-quill-new"
import 'react-quill-new/dist/quill.snow.css';

const EntryForm = () => {
    const [content, setContent] = useState('')

    const handleSubmit = (e) => {
        e.preventDefault()

    }

    return (
        <form action="">
            <label htmlFor="">Enter Book</label>
                <br />
                    <ReactQuill theme="snow" value={content} onChange={setContent} />
                <br />
            <button type="submit" onClick={handleSubmit}>Save Entry</button>
        </form>
    )
}

export default EntryForm;