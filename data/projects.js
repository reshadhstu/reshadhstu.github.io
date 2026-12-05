/* =====================================================================
   PROJECT LIBRARY  (works.html)
   Add a project: copy one line, paste it at the top of PROJECTS, edit it.
     c   category id: live | casual | hyper | xr | apps | interactive | embedded
     t   title            cl  client
     e   engine           p   platforms
     tg  tech / tags      s   short description
     yt  YouTube video id (optional, e.g. "X6nbW-xnw-0" from youtube.com/watch?v=X6nbW-xnw-0)
     img image path (optional, put the file in /images), e.g. "images/my-game.webp"
     ios  App Store link (optional) — shows an "App Store" button
     play Google Play app id (optional) — shows a "Get it on Google Play" button
     gl  emoji shown when there is no image or video
   ===================================================================== */
window.CATS = [["all", "All Projects", "🕹️", "#ffffff"], ["live", "Live Hits", "🔥", "#00f0ff"], ["casual", "Brand Games", "🎲", "#ff2bd6"], ["hyper", "Hyper-Casual", "⚡", "#ffd84d"], ["xr", "AR / VR", "🥽", "#8b5cff"], ["apps", "Apps & AI", "📱", "#39ff88"], ["interactive", "Interactive", "🌐", "#ff7a2b"], ["embedded", "Hardware & Sims", "🤖", "#00ffa3"]];

window.PROJECTS = [
  {c: "live", t: "Tic Tac Toe Glow", cl: "Gravitysoft OÜ", e: "Unity", p: "Android · iOS", tg: "Architecture, Optimization, AppLovin MAX", s: "Flagship neon Tic Tac Toe — 100M+ downloads, 4.2★. Tech direction, optimization and monetization.", img: "images/tttg.webp", gl: "❌⭕", play: "com.arcsys.tictactoe", ios: "https://apps.apple.com/us/app/tic-tac-toe-glow-puzzle-game/id1560341418"},
  {c: "live", t: "Spot It: Find the Difference", cl: "Gravitysoft OÜ", e: "Unity", p: "Android", tg: "Level system, Hints, Monetization", s: "Find-the-difference puzzler with 10M+ downloads and a 4.3★ rating.", img: "images/spot-it.webp", gl: "🔍", play: "ru.iprado.spot"},
  {c: "live", t: "Air Hockey Glow HD", cl: "Gravitysoft OÜ", e: "Unity", p: "Android", tg: "Physics, Local MP, Optimization", s: "Neon 2-player air hockey — 500K+ downloads, 4.6★.", img: "images/air-hockey.webp", gl: "🏒", play: "com.air.hockey.glow.hd"},
  {c: "live", t: "myClassmate – Play & Learn", cl: "ITC Classmate", e: "Unity", p: "Android", tg: "Gamification, Leaderboards", s: "48 skill games for kids. Led a 5–8 person team; 1M+ downloads.", gl: "🎓", img: "images/myclassmate.webp", play: "com.XYZ.ITCClassMate"},
  {c: "casual", t: "Escape Racing", cl: "Alienide Interactive", e: "Unity", p: "Android", tg: "Endless racing", s: "Endless highway chase — dodge police and air strikes, upgrade and unlock cars.", yt: "rPM4sqmbLSY", gl: "🏎️", img: "images/escape-racing.webp"},
  {c: "casual", t: "Paper Plane", cl: "Alienide Interactive", e: "Cocos Creator", p: "FB Messenger", tg: "Messenger SDK, Heroku", s: "Tap-and-hold endless flyer with global and friends leaderboards.", yt: "bs8dbtU9qsc", gl: "✈️"},
  {c: "casual", t: "Tour De Rainbow", cl: "SPA · Akij Foods", e: "Unity", p: "Android", tg: "Puzzle", s: "30-second picture-matching puzzle for a beverage brand.", yt: "2cHd6W0om_M"},
  {c: "casual", t: "Catch the Pitha Thief", cl: "Mojo · Akij Foods", e: "Unity", p: "PC", tg: "Cycling machine, Arduino", s: "Pedal a real bike through Dhaka traffic to chase a cake thief.", yt: "gK0itFS5CT4", gl: "🚲"},
  {c: "casual", t: "Mojo “Search” Arcade", cl: "Mojo · Akij Foods", e: "Unity", p: "PC", tg: "X3D Joystick", s: "Joystick maze racer built for the Dhaka International Trade Fair.", yt: "KwTGrbSMPvU", gl: "🕹️"},
  {c: "casual", t: "Paris Getaway", cl: "Robi Axiata", e: "Unity", p: "PC", tg: "Tandem bikes, Arduino", s: "Couples race real tandem bikes to the Eiffel Tower — a Valentine's activation.", yt: "1fCMfUWdh5U", gl: "🚲"},
  {c: "casual", t: "TVS Apache Throttle DNA", cl: "TVS Apache", e: "Unity", p: "PC", tg: "Real bike, Arduino, MPU6050", s: "A real Apache RTR 150 converted into the game controller.", yt: "K-dqErTATQY", gl: "🏍️"},
  {c: "casual", t: "Speed Track Master Racing", cl: "Speed · Akij Foods", e: "Unity", p: "Android", tg: "PHP, MySQL", s: "Kart racer with weekly leaderboard prizes and an admin dashboard.", yt: "L3hzKpbCvmY", img: "images/p-b95ad2a5.webp", gl: "🏁"},
  {c: "casual", t: "Agent Fresh", cl: "Unilever Bangladesh", e: "Unity", p: "Android", tg: "Endless runner", s: "Endless runner through Dhaka streets fighting evil bacteria.", yt: "uNTkaS9y76o", gl: "🦠"},
  {c: "casual", t: "Banglalink Nouka Baich", cl: "Banglalink (Orascom)", e: "Unity", p: "PC", tg: "Xbox Kinect", s: "Motion-controlled boat race recreating a traditional Bangladeshi festival.", yt: "ZuGG35STcjQ", gl: "🚣"},
  {c: "casual", t: "ASUS Crazy Football", cl: "ASUS Bangladesh", e: "Unity", p: "Android · Facebook", tg: "Unified leaderboard", s: "World Cup 2014 free-kick game across mobile and Facebook.", img: "images/p-26797d52.webp", gl: "⚽"},
  {c: "casual", t: "Bondhu Garage Racing", cl: "Grameenphone (Telenor)", e: "Unity", p: "PC", tg: "Logitech Driving Force GT", s: "Drive the Bondhu bus, pick up friends and beat the clock.", yt: "JW2R_b8zScc", gl: "🚌"},
  {c: "casual", t: "Free Kick Mania", cl: "Pran India", e: "Unity", p: "Android · Facebook", tg: "World Cup 2014", s: "Free-kick challenge that became popular with Indian players.", img: "images/p-14c0c523.webp", gl: "⚽"},
  {c: "casual", t: "Luxury of Life", cl: "British American Tobacco", e: "Unity", p: "PC", tg: "Driving sim gear", s: "Sail a yacht to discover an island, swim and climb its peak.", yt: "aIs8GXdAG_8", gl: "🛥️"},
  {c: "casual", t: "The Navigator", cl: "British American Tobacco", e: "Unity", p: "PC", tg: "Speed wheel", s: "Race rival ships through a dynamic storm and sea system.", yt: "4LvJ6n4TRIg", gl: "⛵"},
  {c: "casual", t: "Discovery of Fire", cl: "British American Tobacco", e: "Unity", p: "PC", tg: "Leap Motion", s: "Use hand gestures to gather wood and light the first fire.", yt: "W4RvbMs7xNI", gl: "🔥"},
  {c: "casual", t: "River Island", cl: "British American Tobacco", e: "Unity", p: "PC", tg: "Xbox Kinect", s: "Row a real wooden boat to cross a virtual river.", yt: "KJFKwROV3lc", gl: "🚣"},
  {c: "casual", t: "Banglalink 3G Booster", cl: "Banglalink (Orascom)", e: "Unity", p: "Web · Facebook", tg: "PHP, MySQL", s: "Browser 3D bike racer around Hatirjheel with live leaderboards.", yt: "YR5AvrQEJgA", gl: "🏍️"},
  {c: "casual", t: "Evaly Pahela Baishakh", cl: "Evaly", e: "Unity", p: "WebGL", tg: "Photon PUN 2", s: "Multiplayer virtual Bengali New Year fair during COVID-19.", yt: "JrQ82BWPAlk"},
  {c: "casual", t: "Qubee Champion of the Cosmos", cl: "QUBEE", e: "Unity", p: "Web · Facebook", tg: "Cricket", s: "Intergalactic cricket — humans vs aliens for World Cup 2015.", yt: "59fEXAQastQ", gl: "🏏"},
  {c: "hyper", t: "Cup Stack", cl: "Alienide Interactive", e: "Unity", p: "Android", tg: "Hyper-casual", s: "Swipe to stack cups and dodge deadly spikes.", img: "images/hc-cup-stack.webp"},
  {c: "hyper", t: "Fun Build", cl: "Alienide Interactive", e: "Unity", p: "Android", tg: "Hyper-casual", s: "One-tap cannon puzzle that paints colorful art.", img: "images/hc-fun-build.webp"},
  {c: "hyper", t: "Splash 'Em", cl: "Alienide Interactive", e: "Unity", p: "Android", tg: "Hyper-casual", s: "Splash pedestrians, then outrun the angry crowd.", img: "images/hc-splash-em.webp"},
  {c: "hyper", t: "Super Nanny", cl: "Alienide Interactive", e: "Unity", p: "Android", tg: "Hyper-casual", s: "Runner where you collect babies and lead them to the playground.", img: "images/hc-super-nanny.webp"},
  {c: "hyper", t: "Super Dash Run", cl: "Alienide Interactive", e: "Unity", p: "Android", tg: "Hyper-casual", s: "Dash, smash walls and topple towers.", img: "images/hc-super-dash.webp"},
  {c: "hyper", t: "Gold Ball Defense", cl: "Alienide Interactive", e: "Unity", p: "Android", tg: "Hyper-casual", s: "Guard your gold with unlockable weapons.", img: "images/hc-gold-ball.webp"},
  {c: "hyper", t: "Push N Run", cl: "Alienide Interactive", e: "Unity", p: "Android", tg: "Hyper-casual", s: "Pick the right path, grow your number, win the fight.", img: "images/hc-push-n-run.webp"},
  {c: "hyper", t: "Heist Driver", cl: "Alienide Interactive", e: "Unity", p: "Android", tg: "Hyper-casual", s: "Racing meets shooting in one fast heist.", img: "images/hc-heist-driver.webp"},
  {c: "hyper", t: "Ring Rush 3D", cl: "Alienide Interactive", e: "Unity", p: "Android", tg: "Hyper-casual", s: "Grab rings, dodge obstacles, boost your multiplier.", img: "images/hc-ring-rush.webp"},
  {c: "xr", t: "Go Explore", cl: "British American Tobacco", e: "Unity", p: "Android", tg: "Vuforia AR", s: "AR app that unlocks games, music and offers from markers.", img: "images/go-explore.webp"},
  {c: "xr", t: "3D Color Magic", cl: "Savlon Twinkle", e: "Unity", p: "Mobile", tg: "Vuforia AR", s: "Kids' colouring books whose drawings come alive in AR.", img: "images/color-magic-3d.webp"},
  {c: "xr", t: "Bijoy Itihas", cl: "Robi Axiata", e: "Unity", p: "Mobile", tg: "Vuforia AR", s: "Scan banknotes to unlock Bangladesh's independence story. 🏆 Won 6 awards at Commward 2018.", yt: "X6nbW-xnw-0", gl: "🇧🇩"},
  {c: "xr", t: "ISHO AR Home Decor", cl: "ISHO", e: "Unity", p: "Android", tg: "AR Foundation, ARCore", s: "Place real furniture in your room before you buy.", yt: "yDDYr7wGe_4", gl: "🛋️"},
  {c: "xr", t: "A Journey to Skitto World", cl: "Grameenphone (Telenor)", e: "Unity", p: "PC", tg: "HTC Vive", s: "Retro VR rocket ride to planet Skitto.", yt: "HdLxhdQbNUo", gl: "🚀"},
  {c: "xr", t: "Fruit Ninja VR", cl: "Grameenphone (Telenor)", e: "Unity", p: "PC", tg: "HTC Vive", s: "Slice and juggle fruit with VR katanas.", yt: "F7jMvv9XleU", gl: "🍉"},
  {c: "xr", t: "Into the Blue", cl: "British American Tobacco", e: "Unity", p: "PC", tg: "HTC Vive, motion rig, Arduino", s: "Ride a real motion surfboard through giant VR waves.", yt: "Ll0LFHOk6Ek", gl: "🏄"},
  {c: "xr", t: "Wing Glider", cl: "British American Tobacco", e: "Unity", p: "PC", tg: "HTC Vive, motion rig, Arduino", s: "VR glide from canyon clouds into a high-tech city.", yt: "a48bH1v8dr8", gl: "🪂"},
  {c: "xr", t: "Wing Suit", cl: "Grameenphone (Telenor)", e: "Unity", p: "PC", tg: "Oculus Rift, motion rig", s: "3G-to-4G wingsuit flight on a moving motion platform.", yt: "hL3r54etxq0", gl: "🪂"},
  {c: "xr", t: "Banglalink VR Football", cl: "Banglalink (Orascom)", e: "Unity", p: "Mobile", tg: "Samsung Gear VR", s: "Brazil vs Argentina in VR for World Cup 2018.", yt: "4Vj1OAJlOXA", gl: "⚽"},
  {c: "xr", t: "Power Train VR Tour", cl: "Bluescomm Events", e: "Unity", p: "PC", tg: "Oculus Rift DK2", s: "VR tour of Bangladesh's growing power sector.", yt: "um9H7gVENh0"},
  {c: "xr", t: "World of Freshness", cl: "Clemon · Akij Foods", e: "Unity", p: "PC", tg: "Oculus Rift DK2", s: "VR scuba treasure hunt at a beach carnival.", yt: "TvF29_5FGFc", gl: "🤿"},
  {c: "xr", t: "Boropukuria Coal Mine Tour", cl: "Ministry of Power", e: "Unity", p: "PC", tg: "Oculus Rift", s: "VR documentary of Bangladesh's only coal mine.", yt: "vkLhzCt_TbI"},
  {c: "xr", t: "Robi Cricket Mania", cl: "Robi Axiata", e: "Unity", p: "PC", tg: "Kinect, Oculus Rift DK2", s: "Bat in VR with full-body Kinect tracking.", yt: "zgzAp2w3vlA", gl: "🏏"},
  {c: "xr", t: "Go Beyond Racing", cl: "Grameenphone (Telenor)", e: "Unity", p: "PC", tg: "Oculus Rift, racing seat", s: "VR racer with wheel and racing seat.", yt: "gjaxlosfzZ0", gl: "🏁"},
  {c: "xr", t: "Big Kahuna", cl: "British American Tobacco", e: "Unity", p: "PC", tg: "HTC Vive, hand tracking", s: "Deep-sea VR treasure dive — watch your oxygen and the shark.", yt: "RkQqPwGRe2o", gl: "🦈"},
  {c: "apps", t: "DW 2020 Virtual Expo", cl: "ICT Division, Bangladesh", e: "Unity", p: "Android · iOS · WebGL", tg: "Photon PUN 2, live streaming", s: "Virtual Digital World 2020 — 290+ exhibitors, ~2M visitors.", yt: "R57JjASAim8", gl: "🏛️"},
  {c: "apps", t: "Ultimate Player", cl: "British American Tobacco", e: "Unity", p: "Android · iOS", tg: "Mapbox", s: "Location-based race app for field officers.", img: "images/ultimate-player.webp", gl: "🗺️"},
  {c: "apps", t: "Bata Shoe Size Try-On", cl: "Bata", e: "Unity + Python", p: "Android", tg: "OpenCV, Flask, GCP", s: "Measures your foot from a photo and finds your Bata size.", yt: "i6VEt2kl_HI", gl: "👟"},
  {c: "interactive", t: "bKash AI Photo Booth", cl: "bKash", e: "Unity + Python", p: "PC", tg: "FastAPI, Inswapper AI", s: "AI face-swap with your favourite hero, plus QR download.", yt: "4cGxskFhRRw", gl: "🤖"},
  {c: "interactive", t: "Virtual Fitting Room", cl: "Grameenphone (Telenor)", e: "Unity", p: "PC", tg: "Xbox Kinect", s: "Try on outfits with gestures and body mapping.", yt: "UoygXJPvk9Y", gl: "👕"},
  {c: "interactive", t: "Motion Activated Wall", cl: "Grey Advertising", e: "Unity", p: "PC", tg: "Kinect 2.0", s: "18-ft LED wall that reacts to people walking by.", yt: "Ji3hhEUv8FE"},
  {c: "interactive", t: "Super Petrochemical Tour", cl: "Super Petrochemical", e: "Unity", p: "PC", tg: "Touchscreen", s: "Interactive fly-through of a fuel plant for an energy fair.", yt: "wKn_iuUA82k"},
  {c: "interactive", t: "Robi Experience Center AV", cl: "Robi Axiata", e: "Unity", p: "PC", tg: "Weather API, 47-ft LED", s: "Live AV that shifts with real time and weather.", yt: "uH2qXfE4_kk"},
  {c: "embedded", t: "Automatic Firing Assessment", cl: "Bangladesh Army", e: "Unity", p: "PC", tg: "OpenCV, ML, custom scanner", s: "Scans targets and scores shooters automatically.", yt: "hKOAsr_xcyk", gl: "🎯"},
  {c: "embedded", t: "The Maze", cl: "Grameenphone (Telenor)", e: "Unity", p: "PC", tg: "Leap Motion, Arduino", s: "Robotic maze table steered by hand movement.", yt: "iagD8rUIoU8", gl: "🌀"},
  {c: "embedded", t: "Tank Simulator", cl: "Bangladesh Army", e: "Unity", p: "PC", tg: "Arduino, actuators", s: "Tank training demo with hardware actuators.", yt: "KZlXdWuGGVQ", gl: "🛡️"},
  {c: "embedded", t: "Army Training Simulators", cl: "Bangladesh Army (EERT)", e: "UDK", p: "PC", tg: "UnrealScript", s: "Tank, driving, ATGM and mining simulators.", gl: "🛡️"},
];
