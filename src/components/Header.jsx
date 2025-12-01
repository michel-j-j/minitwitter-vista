const Header = ({ onNavigate }) => (
    <header className="bg-blue-600 text-white p-4 shadow-lg">
        <div className="container mx-auto flex justify-between items-center">
            <h1 className="text-2xl font-bold">Mini Twitter</h1>
            <nav className="space-x-4">
                <button
                    onClick={() => onNavigate('home')}
                    className="hover:bg-blue-700 px-4 py-2 rounded transition"
                >
                    Home
                </button>
                <button
                    onClick={() => onNavigate('create')}
                    className="hover:bg-blue-700 px-4 py-2 rounded transition"
                >
                    Nuevo Tweet
                </button>
            </nav>
        </div>
    </header>
);

export default Header;