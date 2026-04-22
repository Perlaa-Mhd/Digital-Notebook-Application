import { useNoteStore } from "../../store/Store";

function AddNoteForm() {
  const priorities = [1, 2, 3, 4, 5];

  const {
    title,
    content,
    priority,
    category,
    setTitle,
    setContent,
    setPriority,
    setCategory,
    handleAddNote,
    editingNote,
    handleSaveEdit
  } = useNoteStore();

  return (
    <div className="flex flex-col gap-4 border border-slate-200 p-6 w-[500px] h-[600px] bg-white shadow-2xl rounded-2xl">
      
      <div className="flex flex-col gap-1.5 w-full">
        <label className="text-sm font-bold text-slate-500 ml-1">TITLE</label>
        <input
          type="text"
          placeholder="Note title"
          className="w-full p-3 border border-slate-500 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
      </div>

      <div className="flex flex-col gap-1.5 w-full">
        <label className="text-sm font-bold text-slate-500 ml-1">CONTENT</label>
        <textarea
          placeholder="Note something down..."
          className="w-full h-40 border border-slate-200 rounded-xl p-3 resize-none focus:ring-2 focus:ring-blue-500 outline-none transition-all"
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />
      </div>

      <div className="flex flex-col gap-2">
        <label className="text-sm font-bold text-slate-500 ml-1">PRIORITY</label>
        <div className="flex flex-row justify-between bg-slate-50 p-2 rounded-xl border border-slate-100">
          {priorities.map((p) => (
            <label key={p} className="flex items-center gap-1 cursor-pointer hover:text-blue-600 transition-colors">
              <input
                type="radio"
                name="priority"
                className="accent-blue-600"
                checked={priority === `priority${p}`}
                value={`priority${p}`}
                onChange={(e) => setPriority(e.target.value)}
              />
              <span className="text-sm font-medium">{p}</span>
            </label>
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <label className="text-sm font-bold text-slate-500 ml-1">CATEGORY</label>
        <select
          className="w-full p-3 border border-slate-200 rounded-xl bg-slate-50 outline-none"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option value="default">Select a category</option>
          <option value="work">Work</option>
          <option value="home">Home</option>
          <option value="study">Study</option>
        </select>
      </div>

      <div className="mt-auto">
        <button
          className={`w-full py-3 rounded-xl font-bold text-white transition-transform active:scale-95 shadow-lg ${
            editingNote ? "bg-green-500 shadow-green-200" : "bg-blue-600 shadow-blue-200"
          }`}
          onClick={editingNote ? handleSaveEdit : handleAddNote}
        >
          {editingNote ? "Save Changes" : "Add Note"}
        </button>
      </div>
    </div>
  );
}

export default AddNoteForm;