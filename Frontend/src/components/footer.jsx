export default function Footer() {
  return (
    <footer className="bg-slate-900 border-t border-slate-700 mt-auto">
      <div className="max-w-7xl mx-auto py-4 text-center text-gray-400">

        © {new Date().getFullYear()} NoteKeeper.
        Built with ❤️ using React + Node + MongoDB

      </div>
    </footer>
  );
}