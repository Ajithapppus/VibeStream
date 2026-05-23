import { useState, useRef, useEffect } from 'react';

export default function AjithMusic() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentSong, setCurrentSong] = useState("");
  const audioRef = useRef(null);

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(err => console.log("React playback failed: ", err));
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, currentSong]);

  const playlists = [
    {
      title: 'Top Hits 2026',
      desc: 'Trending songs around the world',
      image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?q=80&w=1200&auto=format&fit=crop'
    },
    {
      title: 'Chill Vibes',
      desc: 'Relax and enjoy your mood',
      image: 'https://images.unsplash.com/photo-1511379938547-c1f69419868d?q=80&w=1200&auto=format&fit=crop'
    },
    {
      title: 'Workout Mix',
      desc: 'Boost your gym energy',
      image: 'https://images.unsplash.com/photo-1507838153414-b4b713384a76?q=80&w=1200&auto=format&fit=crop'
    },
    {
      title: 'Malayalam Beats',
      desc: 'Latest Malayalam hits',
      image: 'https://images.unsplash.com/photo-1516280440614-37939bbacd81?q=80&w=1200&auto=format&fit=crop'
    }
  ];

  const songs = [
    {
      name: "Arabic Kuthu",
      artist: "Anirudh",
      duration: "4:30",
      audio: "/songs/song1.mp3"
    },
    {
      name: "Hukum",
      artist: "Anirudh",
      duration: "3:50",
      audio: "/songs/song2.mp3"
    },
    {
      name: "Aathi (YouTube Stream)",
      artist: "Anirudh",
      duration: "5:04",
      audio: "https://www.youtube.com/watch?v=YQ6ShcAU_dQ"
    }
  ];

  const handlePlaySong = (song) => {
    setCurrentSong(song.audio);
    setIsPlaying(true);
  };

  const activeSong = songs.find(s => s.audio === currentSong);

  return (
    <div className="min-h-screen bg-black text-white flex select-none">
      {/* Sidebar - Ajith Music Premium Design */}
      <aside className="w-64 bg-zinc-950 p-6 hidden md:block border-r border-zinc-900">
        <div className="flex items-center gap-3 mb-10">
          <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#D4AF37] to-[#E50914] flex items-center justify-center border border-[#D4AF37]/30 shadow-md">
            <span className="text-black font-extrabold text-sm">★</span>
          </div>
          <h1 className="text-2xl font-black tracking-wider bg-gradient-to-r from-[#D4AF37] to-[#E50914] bg-clip-text text-transparent">
            AJITH MUSIC
          </h1>
        </div>

        <nav className="space-y-5 text-zinc-300 font-semibold">
          <div className="flex items-center gap-3 hover:text-[#D4AF37] transition cursor-pointer text-white">
            <span>🏠</span> Home
          </div>
          <div className="flex items-center gap-3 hover:text-[#D4AF37] transition cursor-pointer">
            <span>🔍</span> Search
          </div>
          <div className="flex items-center gap-3 hover:text-[#D4AF37] transition cursor-pointer">
            <span>📚</span> Your Library
          </div>
        </nav>

        <div className="mt-12 border-t border-zinc-900 pt-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-zinc-500 text-xs font-bold uppercase tracking-widest">Playlists</h2>
            <span className="text-xs text-[#D4AF37] font-semibold hover:underline cursor-pointer">+ New</span>
          </div>
          <div className="space-y-3 text-zinc-400 text-sm font-medium">
            <div className="hover:text-white transition cursor-pointer flex items-center gap-2">
              <span className="text-red-500">♥</span> Liked Songs
            </div>
            <div className="hover:text-white transition cursor-pointer flex items-center gap-2">
              <span className="text-[#D4AF37]">★</span> Daily Premium Mix
            </div>
            <div className="hover:text-white transition cursor-pointer flex items-center gap-2">
              <span>💿</span> Malayalam Retro
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-6 overflow-y-auto">
        
        {/* Luxury Gold-Red Gradient Header Banner */}
        <div className="relative overflow-hidden bg-gradient-to-r from-[#1c0e0e] via-[#201808] to-black rounded-3xl p-8 mb-10 shadow-2xl border border-[#D4AF37]/15">
          <div className="absolute right-0 bottom-0 w-80 h-80 bg-gradient-to-br from-[#E50914]/10 to-[#D4AF37]/5 rounded-full filter blur-3xl -z-10"></div>
          
          <div className="flex items-center gap-2 mb-2">
            <span className="bg-[#E50914] text-white text-[9px] font-black tracking-widest uppercase px-2 py-0.5 rounded-md">
              FEATURED
            </span>
            <p className="uppercase tracking-widest text-xs font-semibold text-zinc-400">
              Ajith Premium Studio
            </p>
          </div>
          <h2 className="text-4xl md:text-5xl font-black mb-4 tracking-tight leading-tight">
            Feel The <span className="bg-gradient-to-r from-[#D4AF37] to-[#E50914] bg-clip-text text-transparent">True Rhythm</span>
          </h2>
          <p className="text-zinc-400 max-w-xl text-sm leading-relaxed">
            Listen to your favorite songs, customized versions, Malayalam hits, and enjoy high-fidelity buffer-free streaming.
          </p>

          <button className="mt-6 bg-gradient-to-r from-[#D4AF37] to-[#E50914] hover:opacity-95 text-black font-extrabold px-8 py-3.5 rounded-full shadow-lg hover:scale-[1.02] transition duration-300">
            Play Now
          </button>
        </div>

        {/* Popular Playlists */}
        <section>
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-2xl font-black tracking-tight">Popular Playlists</h3>
            <button className="text-zinc-400 hover:text-white text-xs font-semibold transition">
              Show All
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {playlists.map((item, index) => (
              <div
                key={index}
                className="bg-zinc-950 hover:bg-zinc-900 border border-zinc-900 hover:border-[#D4AF37]/25 transition-all duration-300 rounded-2xl p-4 shadow-lg cursor-pointer group"
              >
                <div className="overflow-hidden rounded-xl mb-4 aspect-video relative">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                  />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition duration-300 flex items-center justify-center">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#E50914] flex items-center justify-center shadow-lg transform translate-y-3 group-hover:translate-y-0 transition duration-300">
                      <span className="text-white text-lg">▶</span>
                    </div>
                  </div>
                </div>

                <h4 className="text-lg font-bold mb-1 tracking-tight group-hover:text-[#D4AF37] transition">{item.title}</h4>
                <p className="text-zinc-400 text-xs leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Songs List Section */}
        <section className="mt-14">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-2xl font-black tracking-tight">Songs List</h3>
            <button className="bg-zinc-900 hover:bg-zinc-800 text-[#D4AF37] border border-[#D4AF37]/30 hover:border-[#D4AF37] px-5 py-2.5 rounded-full text-xs font-bold tracking-wider transition-all duration-200">
              + Add Custom Song
            </button>
          </div>

          <div className="bg-zinc-950 rounded-2xl overflow-hidden border border-zinc-900 shadow-md">
            {songs.map((song, index) => {
              const isCurrent = activeSong && activeSong.name === song.name;
              return (
                <div
                  key={index}
                  onClick={() => handlePlaySong(song)}
                  className={`flex items-center justify-between px-6 py-4 border-b border-zinc-900 hover:bg-zinc-900/60 transition cursor-pointer ${
                    isCurrent ? 'bg-zinc-900/40 border-l-2 border-l-[#D4AF37]' : ''
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center font-extrabold text-sm ${
                      isCurrent 
                        ? 'bg-gradient-to-r from-[#D4AF37] to-[#E50914] text-white shadow-md' 
                        : 'bg-zinc-900 text-zinc-400 group-hover:bg-zinc-800'
                    }`}>
                      {isCurrent && isPlaying ? '🔊' : '♪'}
                    </div>

                    <div>
                      <h4 className={`font-bold text-sm ${isCurrent ? 'text-[#D4AF37]' : 'text-white'}`}>{song.name}</h4>
                      <p className="text-zinc-400 text-xs mt-0.5">{song.artist}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-6">
                    <span className="text-zinc-500 text-xs font-semibold">
                      {song.duration}
                    </span>

                    <button
                      onClick={() => setCurrentSong(song.audio)}
                      className="bg-green-500 px-4 py-2 rounded-full"
                    >
                      Play
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </main>

      {/* Floating Audio Deck Footer */}
      <div className="fixed bottom-0 left-0 right-0 bg-zinc-950/95 backdrop-blur-md border-t border-zinc-900 px-6 py-4 flex flex-col md:flex-row items-center justify-between z-50 shadow-2xl gap-3 md:gap-6">
        <div className="flex items-center justify-between w-full md:w-auto">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-lg bg-zinc-900 flex items-center justify-center text-[#D4AF37] font-black border border-[#D4AF37]/20 shadow-md">
              📻
            </div>
            <div>
              <h4 className="font-bold text-sm tracking-tight">{activeSong ? activeSong.name : "Select a song"}</h4>
              <p className="text-zinc-400 text-xs mt-0.5">{activeSong ? activeSong.artist : "Ajith Music Premium"}</p>
            </div>
          </div>

          <div className="flex items-center gap-4 md:hidden">
            <button 
              onClick={() => setIsPlaying(!isPlaying)}
              className="w-9 h-9 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#E50914] text-black font-bold text-sm flex items-center justify-center shadow-md"
            >
              {isPlaying ? '⏸' : '▶'}
            </button>
          </div>
        </div>

        {/* User-requested Native HTML5 Audio Controller Tag */}
        <div className="w-full md:max-w-md">
          <audio ref={audioRef} controls autoPlay src={currentSong} className="w-full mt-4"></audio>
        </div>

        <div className="hidden md:flex items-center gap-5">
          <button className="text-zinc-400 hover:text-white transition text-sm">⏮</button>
          <button 
            onClick={() => setIsPlaying(!isPlaying)}
            className="w-11 h-11 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#E50914] text-black font-extrabold text-lg flex items-center justify-center hover:scale-105 shadow-md active:scale-95 transition"
          >
            {isPlaying ? '⏸' : '▶'}
          </button>
          <button className="text-zinc-400 hover:text-white transition text-sm">⏭</button>
        </div>
      </div>
    </div>
  );
}
