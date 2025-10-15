import { useState } from 'react'
import { seedPosts } from './data/posts'
import Feed from './components/Feed'
import Navbar from './components/Navbar.jsx'
import Composer from './components/Composer'
import './index.css'
export default function App() {
  const [posts, setPosts] = useState(seedPosts)

  return (
    <>
      <Navbar />
      <main>
        <Composer setPosts={setPosts} />
        <Feed posts={posts} setPosts={setPosts} />
      </main>
    </>
  )
}