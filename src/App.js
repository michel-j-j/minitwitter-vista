import {useEffect, useState} from "react";
import Header from "./components/Header";
import UserList from "./components/UserList";
import TweetCard from "./components/TweetCard";
import CreateTweetForm from "./components/CreateTweetForm";

const API_BASE_URL = '/api';

export default function MiniTwitterApp() {
  const [view, setView] = useState('home');
  const [users, setUsers] = useState([]);
  const [tweets, setTweets] = useState([]);
  const [selectedUserId, setSelectedUserId] = useState(null);
  const [page, setPage] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [userTweetsPage, setUserTweetsPage] = useState(0);
  const [hasMoreUserTweets, setHasMoreUserTweets] = useState(true);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchUsers();
  }, []);

  useEffect(() => {
    if (view === 'home' && selectedUserId === null) {
      fetchAllTweets();
    }
  }, [view, page]);

  const fetchUsers = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/users`);
      const data = await response.json();
      setUsers(data);
    } catch (error) {
      console.error('Error fetching users:', error);
    }
  };

  const fetchAllTweets = async () => {
    setLoading(true);
    try {
      const response = await fetch(`${API_BASE_URL}/tweets?page=${page}&size=10`);
      const data = await response.json();
      setTweets(data.content);
      setTotalPages(data.totalPages);
    } catch (error) {
      console.error('Error fetching tweets:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchUserTweets = async (userId, pageNum = 0, append = false) => {
    setLoading(true);
    try {
      const response = await fetch(`${API_BASE_URL}/tweets/user/${userId}?page=${pageNum}&size=15`);
      const data = await response.json();

      if (append) {
        setTweets(prev => [...prev, ...data]);
      } else {
        setTweets(data);
      }

      setHasMoreUserTweets(data.length === 15);
    } catch (error) {
      console.error('Error fetching user tweets:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleUserClick = (userId) => {
    setSelectedUserId(userId);
    setUserTweetsPage(0);
    setView('home');
    fetchUserTweets(userId, 0);
  };

  const handleLoadMore = () => {
    const nextPage = userTweetsPage + 1;
    setUserTweetsPage(nextPage);
    fetchUserTweets(selectedUserId, nextPage, true);
  };

  const handleBackToAll = () => {
    setSelectedUserId(null);
    setPage(0);
    setView('home');
  };

  const handleTweetCreated = () => {
    setTimeout(() => {
      setView('home');
      if (selectedUserId) {
        fetchUserTweets(selectedUserId, 0);
      } else {
        fetchAllTweets();
      }
    }, 1500);
  };

  return (
      <div className="min-h-screen bg-gray-100">
        <Header onNavigate={setView} />

        <div className="container mx-auto p-4">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            {/* Panel izquierdo - Lista de usuarios */}
            <div className="lg:col-span-1">
              <UserList
                  users={users}
                  onUserClick={handleUserClick}
                  selectedUserId={selectedUserId}
              />
            </div>

            {/* Panel principal */}
            <div className="lg:col-span-3">
              {view === 'create' ? (
                  <CreateTweetForm users={users} onSuccess={handleTweetCreated} />
              ) : (
                  <>
                    <div className="bg-white p-4 rounded-lg shadow mb-4">
                      <div className="flex items-center justify-between">
                        <h2 className="text-2xl font-bold text-gray-800">
                          {selectedUserId
                              ? `Tweets de @${users.find(u => u.id === selectedUserId)?.userName || ''}`
                              : 'Todos los Tweets'}
                        </h2>
                        {selectedUserId && (
                            <button
                                onClick={handleBackToAll}
                                className="bg-gray-200 hover:bg-gray-300 px-4 py-2 rounded transition text-gray-700"
                            >
                              Ver todos
                            </button>
                        )}
                      </div>
                    </div>

                    {loading && tweets.length === 0 ? (
                        <div className="text-center py-8 text-gray-500">Cargando...</div>
                    ) : tweets.length === 0 ? (
                        <div className="bg-white p-8 rounded-lg shadow text-center text-gray-500">
                          No hay tweets para mostrar
                        </div>
                    ) : (
                        <>
                          {tweets.map(tweet => (
                              <TweetCard key={tweet.id} tweet={tweet} />
                          ))}

                          {/* Paginación para todos los tweets */}
                          {!selectedUserId && (
                              <div className="flex justify-center gap-4 mt-6">
                                <button
                                    onClick={() => setPage(p => p - 1)}
                                    disabled={page === 0}
                                    className="px-6 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition"
                                >
                                  ← Anterior
                                </button>
                                <span className="px-6 py-2 bg-white rounded shadow">
                          Página {page + 1} de {totalPages}
                        </span>
                                <button
                                    onClick={() => setPage(p => p + 1)}
                                    disabled={page >= totalPages - 1}
                                    className="px-6 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition"
                                >
                                  Siguiente →
                                </button>
                              </div>
                          )}

                          {/* Botón "Mostrar más" para tweets de usuario */}
                          {selectedUserId && (
                              <div className="text-center mt-6">
                                <button
                                    onClick={handleLoadMore}
                                    disabled={!hasMoreUserTweets || loading}
                                    className="px-8 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition font-semibold"
                                >
                                  {!hasMoreUserTweets ? 'No hay más...' : loading ? 'Cargando...' : 'Mostrar más'}
                                </button>
                              </div>
                          )}
                        </>
                    )}
                  </>
              )}
            </div>
          </div>
        </div>
      </div>
  );
}