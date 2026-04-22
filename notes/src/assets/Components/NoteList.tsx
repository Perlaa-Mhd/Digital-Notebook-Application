import { useNoteStore } from "../../store/Store";
import Note from "./Note";

function NoteList(){
 const{ notes,
  handleStartEdit,
  setEditingNote,
  handleDelete,
  filterPriority,
  filterCategory,
  setFilterPriority,
  setFilterCategory
}=useNoteStore()

  const filteredNotes = notes.filter((note: any) => {
    const priorityMatch =
      filterPriority === "default" || note.priority === filterPriority;
    const categoryMatch =
      filterCategory === "default" || note.category === filterCategory;
    return priorityMatch && categoryMatch;
  });

  return (
    <div className="flex flex-col gap-4 border border-slate-200 p-6  w-[500px] h-[600px] bg-white shadow-2xl rounded-2xl overflow-hidden">
      
      {/* 1. Header */}
      <div className="flex items-center justify-between border-b border-slate-300 pb-3">
        <h1 className="text-xl font-bold text-slate-800 flex items-center gap-2">
          <i className="fa-solid fa-clipboard-list text-blue-600"></i> 
          Notes
        </h1>
        <span className="bg-slate-100 text-slate-500 text-xs font-bold px-2 py-1 rounded-full">
          {filteredNotes.length} Notes
        </span>
      </div>

      {/* 2.Filter Section */}
      <div className="flex flex-wrap items-center gap-2 bg-slate-200 p-3 rounded-xl">
        <span className="text-xs font-bold text-slate-600 uppercase tracking-tighter">Filter:</span>
        
        <select
          className="flex-1 bg-white border border-slate-200 rounded-lg p-1.5 text-sm outline-none focus:ring-2 focus:ring-blue-400"
          value={filterPriority}
          onChange={(e) => setFilterPriority(e.target.value)}
        >
          <option value="default">All Priorities</option>
          {[1, 2, 3, 4, 5].map(n => (
            <option key={n} value={`priority${n}`}>Priority {n}</option>
          ))}
        </select>

        <select
          className="flex-1 bg-white border border-slate-200 rounded-lg p-1.5 text-sm outline-none focus:ring-2 focus:ring-blue-400"
          value={filterCategory}
          onChange={(e) => setFilterCategory(e.target.value)}
        >
          <option value="default">All Categories</option>
          <option value="work">Work</option>
          <option value="home">Home</option>
          <option value="study">Study</option>
        </select>
      </div>

      {/* 3.Note Area */}
      <div className="flex-1 overflow-y-auto pr-2 flex flex-col gap-3 custom-scrollbar">
        {filteredNotes.length > 0 ? (
          filteredNotes.map((note: any) => (
            <Note
              key={note.id}
              id={note.id}
              title={note.title}
              content={note.content}
              priority={note.priority}
              category={note.category}
              setEditingNote={setEditingNote}
              handleDelete={handleDelete}
              handleStartEdit={handleStartEdit}/>
          ))
        ) : (
          <div className="flex flex-col items-center justify-center h-full text-slate-400 italic">
            <p>No notes found in this category.</p>
          </div>
        )}
      </div>

    </div>
  );
}

export default NoteList;
