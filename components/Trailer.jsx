'use client';
import {useState} from 'react';
import {validVideo,videoFrameAttributes,videoUrl} from '../src/media-links.mjs';

export default function Trailer({videoId,title}) {
  const [activeId,setActiveId]=useState(null);
  if (!validVideo(videoId)) return null;
  return <div className="nx-trailer">
    {activeId===videoId ? <iframe {...videoFrameAttributes(videoId,title)} /> :
      <button type="button" className="nx-play" onClick={()=>setActiveId(videoId)} aria-label={'Play official trailer for '+title}>
        <span className="nx-play-icon" aria-hidden="true">▶</span> Play official trailer
      </button>}
    <a href={videoUrl(videoId)} target="_blank" rel="noopener noreferrer">Watch on YouTube ↗</a>
  </div>;
}
