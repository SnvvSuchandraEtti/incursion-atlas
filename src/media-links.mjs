import {mediaById} from './media.mjs';

export function mediaLinks(title) {
  const data = mediaById[title.id] || {};
  return {
    ...data,
    availability: data.justwatch || 'https://www.justwatch.com/in/search?q=' + encodeURIComponent(title.name),
    video: validVideo(data.trailer) ? data.trailer : null
  };
}
export function validVideo(id) { return typeof id === 'string' && /^[a-zA-Z0-9_-]{11}$/.test(id); }
export function embedUrl(id) { return 'https://www.youtube-nocookie.com/embed/' + id + '?autoplay=1&playsinline=1'; }
export function videoUrl(id) { return 'https://www.youtube.com/watch?v=' + id; }
export function videoFrameAttributes(id,title) {
  return {
    src:embedUrl(id), title: title + ' — official trailer',
    allow:'autoplay; encrypted-media; picture-in-picture; fullscreen',
    referrerPolicy:'strict-origin-when-cross-origin', allowFullScreen:true
  };
}
