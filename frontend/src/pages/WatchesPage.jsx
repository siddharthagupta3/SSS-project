import React, { useEffect, useState } from 'react';
import api from '../api/client';

const toYouTubeEmbed = (url) => {
  if (!url) return '';
  const match = url.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/))([A-Za-z0-9_-]{6,})/);
  return match ? `https://www.youtube.com/embed/${match[1]}?rel=0` : url;
};

const formatDuration = (seconds) => {
  if (!seconds) return '';
  const minutes = Math.floor(seconds / 60);
  const remainder = Math.round(seconds % 60);
  return `${minutes}:${String(remainder).padStart(2, '0')}`;
};

const WatchesPage = () => {
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [activeVideo, setActiveVideo] = useState(null);
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedSearch(search.trim()), 300);
    return () => clearTimeout(timer);
  }, [search]);

  useEffect(() => {
    let active = true;
    const fetchVideos = async () => {
      setLoading(true);
      try {
        const res = await api.get('/videos', {
          params: { search: debouncedSearch, page, limit: 12 },
        });
        if (active && res.data.success) {
          setVideos(res.data.data.videos || []);
          setPages(res.data.data.pages || 1);
        }
      } catch (error) {
        if (active) setVideos([]);
      } finally {
        if (active) setLoading(false);
      }
    };
    fetchVideos();
    return () => { active = false; };
  }, [debouncedSearch, page]);

  const isYouTube = (url) => /youtube\.com|youtu\.be/i.test(url || '');

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 min-h-[75vh]">
      <div className="mb-8 text-center">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#F9A8D4]">SHOP.CO Videos</p>
        <h1 className="mt-2 text-3xl font-black uppercase tracking-tight text-white sm:text-4xl">Watch & Discover</h1>
      </div>

      <div className="mb-8 mx-auto max-w-xl">
        <input
          type="search"
          value={search}
          onChange={(event) => { setSearch(event.target.value); setPage(1); }}
          placeholder="Search videos..."
          className="w-full rounded-full border border-white/15 px-5 py-3 text-sm text-white placeholder-white/40 outline-none focus:ring-2 focus:ring-[#C084FC]"
          style={{ background: 'rgba(255,255,255,0.08)' }}
        />
      </div>

      {loading ? (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {[...Array(6)].map((_, index) => (
            <div key={index} className="animate-pulse">
              <div className="aspect-video rounded-2xl bg-white/10" />
              <div className="mt-3 h-4 rounded bg-white/10" />
              <div className="mt-2 h-3 w-2/3 rounded bg-white/8" />
            </div>
          ))}
        </div>
      ) : videos.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-white/20 py-20 text-center" style={{ background: 'rgba(255,255,255,0.03)' }}>
          <p className="text-sm font-semibold text-white/60">No videos found</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {videos.map((video) => (
            <article
              key={video._id}
              className="group cursor-pointer overflow-hidden rounded-2xl border border-white/15 shadow-lg transition hover:-translate-y-1 hover:border-[#F9A8D4]/40"
              style={{ background: 'rgba(255,255,255,0.05)', backdropFilter: 'blur(8px)' }}
              onClick={() => setActiveVideo(video)}
            >
              <div className="relative aspect-video overflow-hidden bg-white/10">
                {video.thumbnailUrl ? (
                  <img src={video.thumbnailUrl} alt={video.title} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" loading="lazy" />
                ) : (
                  <div className="flex h-full items-center justify-center bg-gradient-to-br from-purple-950 to-emerald-950">
                    <span className="text-4xl text-[#F9A8D4]">▶</span>
                  </div>
                )}
                {video.duration > 0 && (
                  <span className="absolute bottom-2 right-2 rounded bg-black/80 px-2 py-1 text-[10px] font-bold text-white">
                    {formatDuration(video.duration)}
                  </span>
                )}
              </div>
              <div className="p-4">
                <h2 className="line-clamp-2 font-bold text-white">{video.title}</h2>
                {video.description && <p className="mt-1 line-clamp-2 text-xs text-white/60">{video.description}</p>}
                {video.tags?.length > 0 && (
                  <div className="mt-3 flex flex-wrap gap-1">
                    {video.tags.slice(0, 4).map((tag) => (
                      <span key={tag} className="rounded-full bg-white/10 px-2 py-1 text-[10px] font-semibold text-[#C084FC]">#{tag}</span>
                    ))}
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      )}

      {pages > 1 && (
        <div className="mt-10 flex justify-center gap-2">
          {[...Array(pages)].slice(0, 8).map((_, index) => (
            <button
              key={index}
              onClick={() => setPage(index + 1)}
              className={`h-9 w-9 rounded-full text-xs font-bold transition ${page === index + 1 ? 'text-black' : 'border border-white/20 text-white/80 hover:bg-white/10'}`}
              style={page === index + 1 ? { background: 'linear-gradient(135deg,#F5B041,#FFC107)' } : undefined}
            >
              {index + 1}
            </button>
          ))}
        </div>
      )}

      {activeVideo && (
        <div className="fixed inset-0 z-[80] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm" onClick={() => setActiveVideo(null)}>
          <div className="w-full max-w-4xl overflow-hidden rounded-2xl border border-white/15 bg-black shadow-2xl" onClick={(event) => event.stopPropagation()}>
            <div className="flex items-center justify-between px-4 py-3 text-white border-b border-white/10" style={{ background: 'rgba(18,7,36,0.96)' }}>
              <h2 className="line-clamp-1 pr-4 text-sm font-bold text-white">{activeVideo.title}</h2>
              <button onClick={() => setActiveVideo(null)} className="h-9 w-9 rounded-full border border-white/20 text-xl text-white hover:bg-white/10">×</button>
            </div>
            <div className="aspect-video">
              {isYouTube(activeVideo.videoUrl) ? (
                <iframe
                  src={toYouTubeEmbed(activeVideo.videoUrl)}
                  title={activeVideo.title}
                  className="h-full w-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              ) : (
                <video src={activeVideo.videoUrl} poster={activeVideo.thumbnailUrl || undefined} controls autoPlay className="h-full w-full" />
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default WatchesPage;
