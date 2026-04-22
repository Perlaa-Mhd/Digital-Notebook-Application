import { useNoteStore } from '../../store/Store';
import profileImage from './images/notes.webp';

function Note({ id, title, content, priority, category }: any) {
  const { handleStartEdit, handleDelete } = useNoteStore();



  let backgroundColor = "";
  let borderColor = "";

  if (category === "work") {
    backgroundColor = "bg-amber-200";
    borderColor = "border-amber-300";
  } else if (category === "home") {
    backgroundColor = "bg-blue-200";
    borderColor = "border-blue-300";
  } else if (category === "study") {
    backgroundColor = "bg-rose-200";
    borderColor = "border-rose-300";
  } else {
    backgroundColor = "bg-slate-200";
    borderColor = "border-slate-300";
  }

  return (
    <div className={`flex items-center justify-between gap-4 border ${borderColor} rounded-xl p-4 w-full shadow-sm transition-all hover:shadow-md ${backgroundColor}`}>
      
      <img src={profileImage} className="w-12 h-12 rounded-lg object-cover shadow-sm border border-white/50" alt="note icon" />

      <div className="flex-1">
        <h3 className="font-bold text-slate-800 leading-tight">{title}</h3>
        <div className="flex items-center gap-2 mt-1">
          <span className="text-[10px] font-bold text-slate-600 uppercase tracking-wider">
            {priority}
          </span>
          <span className="h-1 w-1 rounded-full bg-slate-600"></span>
          <span className="text-[10px] font-bold text-slate-600 uppercase tracking-wider">
            {category}
          </span>
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <button
          className="p-2 bg-white/80 hover:bg-white text-blue-600 rounded-lg shadow-sm border border-slate-100 transition-colors"
         onClick={() =>
                   handleStartEdit({ id, title, content, priority, category })
}
        >
          <i className="fa-solid fa-pencil text-sm"></i>
        </button>

        <button
          className="p-2 bg-white/80 hover:bg-white text-red-500 rounded-lg shadow-sm border border-slate-100 transition-colors"
          onClick={() => handleDelete(id)}
        >
          <i className="fa-solid fa-trash-can text-sm"></i>
        </button>
      </div>
    </div>
  );
}

export default Note;