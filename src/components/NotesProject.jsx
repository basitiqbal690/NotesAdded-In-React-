import React, { useState } from "react";

const NotesProject = () => {
  const [notes, setNotes] = useState({
    notesHeading: "",
    notesDetails: "",
  });

  const [notesList, setNotesList] = useState([]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setNotes((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setNotesList((prev) => [...prev, notes]);
    setNotes({ notesHeading: "", notesDetails: "" });
  };

  const handleDelete = (indexToDelete) => {
    // setNotesList((prev) => prev.filter((_, index) => index !== indexToDelete));
    setNotesList((prev) => prev.filter((_, index) => index !== indexToDelete));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-black text-white flex flex-col items-center py-10">
      <h1 className="text-4xl font-extrabold mb-8 tracking-wide text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
        📝 Notes App
      </h1>

      <form
        className="bg-gray-800 shadow-2xl rounded-2xl p-8 w-[90%] sm:w-[60%] md:w-[40%] border border-gray-700"
        onSubmit={handleSubmit}
      >
        <div className="mb-6">
          <label
            htmlFor="notesHeading"
            className="block font-semibold text-lg mb-2 text-gray-200"
          >
            Notes Heading
          </label>
          <input
            type="text"
            name="notesHeading"
            id="notesHeading"
            placeholder="Enter Notes Heading"
            className="w-full p-3 rounded-lg bg-gray-900 border border-gray-600 text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
            onChange={handleChange}
            value={notes.notesHeading}
            required
          />
        </div>

        <div className="mb-6">
          <label
            htmlFor="details"
            className="block font-semibold text-lg mb-2 text-gray-200"
          >
            Details
          </label>
          <textarea
            name="notesDetails"
            id="notesDetails"
            rows={5}
            placeholder="Write your note details here..."
            className="w-full p-3 rounded-lg bg-gray-900 border border-gray-600 text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
            onChange={handleChange}
            value={notes.notesDetails}
            required
          ></textarea>
        </div>

        <input
          type="submit"
          className="w-full py-3 cursor-pointer mt-4 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 rounded-lg font-semibold tracking-wide transition-all duration-300 shadow-lg hover:shadow-cyan-500/30"
          value="➕ Add Note"
        />
      </form>

      {notesList.length > 0 && (
        <>
          <h1 className="text-center text-white font-extrabold text-2xl mt-10">
            Added Notes
          </h1>

          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 px-10">
            {notesList.map((note, index) => (
              <div
                key={index}
                className="bg-gray-800 p-5 rounded-xl shadow-lg border border-gray-700 hover:shadow-cyan-500/30 transition 
                     flex flex-col justify-between min-h-[220px]"
              >
                {/* Note Content */}
                <div>
                  <h2 className="text-xl font-bold text-cyan-400 mb-2 break-words">
                    {note.notesHeading}
                  </h2>
                  <p className="text-gray-300 break-words">
                    {note.notesDetails}
                  </p>
                </div>

                {/* Delete Button (aligned bottom) */}
                <div className="flex justify-end mt-4">
                  <button
                    onClick={() => handleDelete(index)}
                    className="cursor-pointer bg-red-500 hover:bg-red-600 text-white text-sm px-3 py-1 
                         rounded-md transition-all duration-200 shadow-md hover:shadow-red-400/30"
                  >
                    🗑️ Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default NotesProject;
