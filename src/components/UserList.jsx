const UserList = ({ users, onUserClick, selectedUserId }) => (
    <div className="bg-white p-4 rounded-lg shadow h-fit sticky top-4">
        <h2 className="text-xl font-bold mb-4 text-gray-800">Usuarios</h2>
        <div className="space-y-2">
            {users.map(user => (
                <button
                    key={user.id}
                    onClick={() => onUserClick(user.id)}
                    className={`w-full text-left p-3 rounded transition ${
                        selectedUserId === user.id
                            ? 'bg-blue-600 text-white'
                            : 'bg-gray-100 hover:bg-gray-200 text-gray-800'
                    }`}
                >
                    @{user.userName}
                </button>
            ))}
        </div>
    </div>
);

export default UserList;