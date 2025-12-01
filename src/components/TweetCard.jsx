import { useState } from 'react';
import { Repeat2 } from 'lucide-react'; // Ícono para el botón de Retweet

const TweetCard = ({ tweet }) => {
    // --- Estado para la actualización optimista ---
    // El backend debe enviar estos campos para cada tweet:
    // - retweetCount: número de retweets.
    // - isRetweetedByUser: booleano que indica si el usuario actual ya lo retweeteó.
    const [isRetweeted, setIsRetweeted] = useState(tweet.isRetweetedByUser || false);
    const [retweetCount, setRetweetCount] = useState(tweet.retweetCount || 0);
    const [isLoading, setIsLoading] = useState(false);

    const handleRetweet = async () => {
        if (isLoading) return;
        setIsLoading(true);

        // --- Actualización Optimista ---
        // Guardamos el estado anterior por si la API falla.
        const previousState = { isRetweeted, retweetCount };

        // Actualizamos la UI inmediatamente.
        setIsRetweeted(!isRetweeted);
        setRetweetCount(prevCount => (isRetweeted ? prevCount - 1 : prevCount + 1));

        try {
            // --- Llamada a la API ---
            const response = await fetch('/tweets/retweet', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    // Aquí deberías incluir tu token de autenticación si es necesario
                    // 'Authorization': `Bearer ${token}`,
                },
                body: JSON.stringify({
                    originalTweetId: tweet.id, // El tweet debe tener un 'id'
                }),
            });

            if (!response.ok) {
                // Si la API falla, revertimos los cambios en la UI.
                alert('Error: No se pudo completar la acción.');
                setIsRetweeted(previousState.isRetweeted);
                setRetweetCount(previousState.retweetCount);
            }
        } catch (error) {
            console.error('Error de red al hacer retweet:', error);
            alert('Hubo un problema de conexión. Inténtalo de nuevo.');
            // Revertimos el estado si hay un error de conexión.
            setIsRetweeted(previousState.isRetweeted);
            setRetweetCount(previousState.retweetCount);
        } finally {
            setIsLoading(false);
        }
    };

    // Clases dinámicas para el botón de retweet usando Tailwind CSS
    const retweetButtonClasses = isRetweeted
        ? 'text-green-500 font-bold' // Estilo si ya está retweeteado
        : 'text-gray-500';          // Estilo por defecto

    return (
        <div className="bg-white p-4 rounded-lg shadow mb-4 border border-gray-200">
            {tweet.isRetweet ? (
                // --- VISTA PARA UN TWEET QUE ES UN RETWEET (sin botón de acción) ---
                <>
                    <div className="text-sm text-gray-500 mb-2">
                        🔄 Retweeteado por @{tweet.retweetedByUserName} el{' '}
                        {new Date(tweet.retweetedAt).toLocaleDateString()}
                    </div>
                    <div className="border-l-4 border-blue-500 pl-4">
                        <div className="flex items-start mb-2">
                            <div className="font-semibold text-gray-800">@{tweet.originalUserName}</div>
                            <div className="text-sm text-gray-500 ml-auto">
                                {new Date(tweet.originalCreatedAt).toLocaleString()}
                            </div>
                        </div>
                        <p className="text-gray-700">{tweet.text}</p>
                    </div>
                </>
            ) : (
                // --- VISTA PARA UN TWEET ORIGINAL (con botón de acción) ---
                <>
                    <div className="flex items-start mb-2">
                        <div className="font-semibold text-gray-800">@{tweet.userName}</div>
                        <div className="text-sm text-gray-500 ml-auto">
                            {new Date(tweet.createdAt).toLocaleString()}
                        </div>
                    </div>
                    <p className="text-gray-700 mb-3">{tweet.text}</p>

                    {/* --- BOTÓN DE RETWEET AÑADIDO AQUÍ --- */}
                    <div className="flex items-center mt-3">
                        <button
                            onClick={handleRetweet}
                            disabled={isLoading}
                            className={`flex items-center gap-2 rounded-full p-2 transition-colors duration-200 ${retweetButtonClasses} hover:bg-green-100 hover:text-green-600 disabled:opacity-50`}
                            aria-label="Retweet"
                        >
                            <Repeat2 size={20} />
                            <span>{retweetCount}</span>
                        </button>
                        {/* Aquí puedes añadir más botones como Like, Reply, etc. */}
                    </div>
                </>
            )}
        </div>
    );
};

export default TweetCard;