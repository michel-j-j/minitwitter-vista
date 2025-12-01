import {useState} from "react";
const API_BASE_URL = '/api';
const CreateTweetForm = ({ users, onSuccess }) => {
    const [userId, setUserId] = useState('');
    const [text, setText] = useState('');
    const [message, setMessage] = useState({ type: '', text: '' });
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setMessage({ type: '', text: '' });

        try {
            const response = await fetch(`${API_BASE_URL}/tweets`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ userId: parseInt(userId), text })
            });

            if (response.ok) {
                setMessage({ type: 'success', text: '✅ Tweet creado exitosamente!' });
                setText('');
                setUserId('');
                onSuccess();
            } else {
                setMessage({ type: 'error', text: '❌ Error al crear el tweet. Verifica los datos.' });
            }
        } catch (error) {
            setMessage({ type: 'error', text: '❌ Error de conexión con el servidor.' });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="bg-white p-6 rounded-lg shadow">
            <h2 className="text-2xl font-bold mb-6 text-gray-800">Crear Nuevo Tweet</h2>

            {message.text && (
                <div className={`p-4 rounded mb-4 ${
                    message.type === 'success' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                }`}>
                    {message.text}
                </div>
            )}

            <div className="space-y-4">
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                        Usuario
                    </label>
                    <select
                        value={userId}
                        onChange={(e) => setUserId(e.target.value)}
                        required
                        className="w-full p-3 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                        <option value="">Selecciona un usuario</option>
                        {users.map(user => (
                            <option key={user.id} value={user.id}>
                                @{user.userName}
                            </option>
                        ))}
                    </select>
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                        Texto del Tweet ({text.length}/280)
                    </label>
                    <textarea
                        value={text}
                        onChange={(e) => setText(e.target.value)}
                        required
                        maxLength={280}
                        rows={4}
                        className="w-full p-3 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                        placeholder="¿Qué está pasando?"
                    />
                </div>

                <button
                    onClick={handleSubmit}
                    disabled={loading || !userId || !text}
                    className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition disabled:bg-gray-400 disabled:cursor-not-allowed"
                >
                    {loading ? 'Publicando...' : 'Publicar Tweet'}
                </button>
            </div>
        </div>
    );
};

export default CreateTweetForm;