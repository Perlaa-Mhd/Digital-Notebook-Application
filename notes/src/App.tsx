import NoteList from './assets/Components/NoteList';
import AddNoteForm from './assets/Components/AddNoteForm';
import './App.css';
import { useNoteStore } from './store/Store'; // ✅ added

function App() {
  const { editingNote } = useNoteStore(); // ✅ added

  return (
    <div className="bg-slate-100 p-8 flex flex-col items-center">
      <header className="mb-10 text-center">
        <h1 className="text-4xl font-bold text-slate-800">
          <i className="fa-solid fa-feather-pointed mr-2"></i>
          My Notebook
        </h1>
      </header>

      <main className="flex flex-row flex-wrap justify-center gap-8 w-full max-w-7xl">
        
        {/* LEFT SIDE */}
        <div className="flex flex-col items-center">
          <h2 className="text-xl font-bold mb-2 text-slate-700">Your Archive</h2>
          <div className="h-[600px] pr-2">
            <NoteList/>
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="flex flex-col items-center">
          <h2 className="text-xl font-bold mb-2 text-slate-700">
            {editingNote ? "Edit Mode" : "New Note"}
          </h2>
          <AddNoteForm/>
        </div>

      </main>
    </div>
  );
}

export default App;