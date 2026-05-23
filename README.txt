=======================================================
           AJITH MUSIC - LOCAL AUDIO STORAGE
=======================================================

Place your custom MP3 tracks in this folder:
- "/songs/song1.mp3" (Arabic Kuthu)
- "/songs/song2.mp3" (Hukum)

When you run the local app using "run.bat" or "run.ps1",
the server will dynamically stream these files.

💡 DIRECT STREAM FALLBACK ACTIVE:
Even if you haven't placed any MP3 files in this folder yet,
our native PowerShell web server (run.ps1) will automatically 
detect the missing tracks and redirect them to a high-speed, 
CORS-free global CDN stream on Wikimedia Commons, so your 
songs play instantly without any silent blocks!
