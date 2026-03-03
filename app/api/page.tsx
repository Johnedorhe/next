/* 
1. use client
2. import react hooks
3. app component
4. create state for data and loading
5. function to fetch cat fact
6. loading state while fetching
7. try catch for error handling
8. useEffect to fetch on initial load
9. render button and fact
*/
'use client'
import React from 'react'
import { useState, useEffect } from 'react'

const Page = () => {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(false)

  const fetchData = async () => {
    setLoading(true)
    try{
      const response = await fetch('https://catfact.ninja/fact', { cache: 'no-store' })
      const result = await response.json()
      setData(result)
    }
    catch(err) {
      console.log('An error occured' + err)
    }
    finally{
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchData()
  }, [])

  return (
    <div>
      <button 
      onClick={fetchData}
      disabled={loading}
      className='my-5 p-2 bg-gray-100 text-gray-700 font-bold disabled:bg-gray-700 disabled:text-gray-400 disabled:cursor-not-allowed'
      >
        {loading ? 'Fetching...' : 'Generate Fact'}
      </button>      

    {data?.fact ? (
      <p>{data.fact}</p>
    ) : !loading && <p>No facts to show</p> }
    </div>
  )
}

export default Page