import { useState } from 'react'
export default function Composer({ setPosts, me='you' }) {
    const [imageUrl, setImageUrl] = useState('')
    const [caption, setCaption] = useState('')

    function submit(e){
        e.preventDefault()
        const url = imageUrl.trim()
        if (!url) return
        const post = {
            id: crypto.randomUUID(),
            author: me, avatar: 'https://i.pravatar.cc/100?u=' + me,
            imageUrl: url, caption: caption.trim(),
            likedByMe: false, likeCount: 0, comments: []
        }
        setPosts(prev => [post, ...prev])
        setImageUrl(''); setCaption('')
    }
    return (
        <form onSubmit={submit}>
            <input placeholder="Image URL" value={imageUrl} onChange={e=>setImageUrl(e.target.value)} style={{ width:'100%', marginBottom:6 }}/>
            <input placeholder="Caption (optional)" value={caption} onChange={e=>setCaption(e.target.value)} style={{ width:'100%'}}/>
            <div style={{ marginTop:8 }}>
                <button type="submit">Share</button>
            </div>                
        </form>
    )}