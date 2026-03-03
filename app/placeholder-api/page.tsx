'use client'

import { useState, useEffect } from "react"

function Page() {
  const [comment, setComment] = useState([])
  const [loading, setLoading] = useState(false)
  const [more, setMore] = useState(10)

  async function fetchComments() {
    setLoading(true)
    try{
      const res = await fetch('https://jsonplaceholder.typicode.com/comments')
      const result = await res.json()
      setComment(result)
    } catch(err) {
      console.log("An error occurred" + err)
    } finally {
      setLoading(false)
    }
  }

  const showMore = async () => {
    setMore(prev => prev + more)
  }
  
/* 
  useEffect(() => {
    fetchComments()
  }, []) */

  return(
    <div>
{comment.length === 0 && (
  <button 
    disabled={loading}
    onClick={fetchComments}
    className="disabled:bg-gray-800 disabled:text-gray-500 p-2 my-2 bg-amber-300 text-blue-700 rounded"
  >
    {loading ? 'Fetching...' : 'Get Comments'}
  </button>
)}


      {comment.length > 0 ? (
        <ul className="space-y-2">
          {comment.slice(0, more).map((item) => (
            <li key={item.id} className="border">
              <h3 className="font-bold text-xl">{item.name}</h3>
              <p className="text-gray-700 text-sm">{item.email}</p>
              <p className="text-sm">{item.body}</p>
            </li>
          ))}
        </ul>
      ) : <p>No comments yet</p> }

      {comment.length > more && (
        <button
        onClick={showMore}
        className="font-bold my-4"
        > Show More (+10) </button>
      ) }
    </div>
  )
}

export default Page