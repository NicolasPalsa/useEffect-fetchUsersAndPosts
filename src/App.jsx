import { useState, useEffect } from 'react'

function App() {
  let [userId, setUserId] = useState('')
  let [userInfo, setUserInfo] = useState(null)
  let [loading, setLoading] = useState(false)
  let [error, setError] = useState(null)
  let [posts, setPosts] = useState([])

  useEffect(() => {
    if (userId < 1) {
      setUserId(1) 
      return
    }
    else if (userId > 10) {
      setUserId(10)
      return
    }
    else if (!userId) {
      setUserInfo(null)
      return
    }
    setLoading(true)
    setError(null)

    async function fetchUser() {
      try {
        const res = await fetch(`https://jsonplaceholder.typicode.com/users/${userId}`)
        const data = await res.json()
        setUserInfo(data)
      }
      catch (error) {
        setError('Error:', error);
      }
      finally {
        setLoading(false)
      }

      try {
        const res = await fetch(`https://jsonplaceholder.typicode.com/posts?userId=${userId}`)
        const data = await res.json()
        setPosts(data.slice(0, 10).map(i => i.body))
      }
      catch (error) {
        setError(error.message);
      }
      finally {
        setLoading(false)
      }

    }

    fetchUser()
  }, [userId])

  return (
    <div>
      <button onClick={() => setUserId(userId-1)}>
        Edellinen
      </button>
      <div>
        {userId}
      </div>
      <button onClick={() => setUserId(userId+1)}>
        Seuraava
      </button>

      {loading && <p>Ladataan...</p>}

      {error && <p style={{ color: "red" }}>{error}</p>}

      {!loading && !error && (

          <div>
            {userInfo && (
              
              <div>
                <h2>User info</h2>
                <p>Name: {userInfo.name}</p>
                <p>City: {userInfo.address.city}</p>
                <h2>User posts</h2>
                {posts.map((post, index) => (
                  <p key={index}>{post}</p>
                ))}
              </div>

            )}
          </div>
      )}

    </div>
  )
}

export default App
