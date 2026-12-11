/* Edit this file for itinerary content. */
const maps = (query) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
const dirs = (from, to) => `https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(from)}&destination=${encodeURIComponent(to)}`;
const isUrl = (value) => /^(https?:)?\/\//i.test(value) || /^(\.{0,2}\/|images\/)/.test(value);

/* Images: pass ANY full URL (or local path like "images/x.jpg") and it is used as-is.
   A bare Unsplash id such as "photo-1512389142860-9c449e58a543" still works. */
const photo = (src) => isUrl(src) ? src : `https://images.unsplash.com/${src}?auto=format&fit=crop&w=800&q=82`;

/* Random image from any URL service (default: picsum.photos).
   randomPhoto("lalbagh")  -> same random image every time for that seed
   randomPhoto()           -> a different random image on every page load */
const RANDOM_IMAGE_URL = (seed, w, h) => `https://picsum.photos/seed/${encodeURIComponent(seed)}/${w}/${h}`;
const randomPhoto = (seed = Math.random().toString(36).slice(2), w = 800, h = 600) => RANDOM_IMAGE_URL(seed, w, h);

/* Videos: pass ANY full URL (YouTube, Vimeo, Instagram, your own...) and it is used as-is.
   Plain text becomes a YouTube search link. */
const yt = (input) => isUrl(input) ? input : `https://www.youtube.com/results?search_query=${encodeURIComponent(input)}`;

/* Instagram icon used on the Videos & Shorts profile links. */
const INSTAGRAM_ICON = "images/instagram.png";

/* Hero background (any URL). */
const HERO_IMAGE = photo("photo-1512389142860-9c449e58a543");

const TRIP = {
  title: "Bangalore Christmas Itinerary",
  dates: "25–28 December 2026",
  base: "Madiwala",
  location: "Bengaluru, Karnataka",
  description: "A bike itinerary for the Christmas weekend: mall hopping, a sunrise lavender farm, mandi and Koramangala food, central Bengaluru shopping streets and a pre-dawn airport transfer.",
  overview: "Four days by bike from Madiwala and Koramangala: Christmas mall lights, Whitefield flower fields, great food and a 2:30 AM airport drop.",
  stats: [
    { value: "4", label: "Days" },
    { value: "25–28", label: "December" },
    { value: "Madiwala", label: "Base" },
    { value: "🏍️", label: "By bike" }
  ],
  quickMaps: [
    { label: "Madiwala", url: maps("Madiwala, Bengaluru") },
    { label: "Orion Mall", url: "https://maps.app.goo.gl/bJuy78FvukbfWAk7A" },
    { label: "Phoenix Mall Of Asia", url: "https://maps.app.goo.gl/W9hMdvBFAmjaSEef9" },
    { label: "Lavender farm", url: "https://maps.app.goo.gl/P9Rs7cBqF1WVgZhD7" },
    { label: "Cubbon Park", url: "https://maps.app.goo.gl/F228Sg18jBayDBcc7" },
    { label: "Commercial Street", url: "https://maps.app.goo.gl/9aK45oUq89LALjVw7" }
  ],
  days: [
    {
      id: "day-1", label: "Day 1", date: "Friday · 25 December",
      title: "South-to-North Mall Hopping",
      description: "Starting at 10:30 AM after your sister freshens up, ride from Koramangala across town to Rajajinagar and Hebbal. Expect heavy Christmas afternoon traffic around both malls.",
      coverImage: "https://th-i.thgim.com/public/incoming/wtepom/article66288838.ece/alternates/FREE_1200/IMG_Christmas_and_New_Ye_1_1_IKAKQQLC.jpg",
      stops: [
        { time: "10:30–11:30 AM", title: "Breakfast at Oru Vadakkan Cafe", subtitle: "4.1★ · ₹200–400 · Keralan. Start right at 10:30 AM so you can eat and hit the road before midday traffic builds.", type: "food", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQgzvgDyTj_raG_VR2GCfguybU3CbyE51n7bg4x-5VwewKtyovDpf0hcCc&s=10", map: "https://maps.app.goo.gl/BNrnEz2UfShom4KLA", note: "Opens at 8:30 AM." },
        { time: "11:30 AM–12:15 PM", title: "Ride to Rajajinagar", duration: "37m", subtitle: "🏍️ Oru Vadakkan Cafe → Orion Mall via Dr Rajkumar Rd. Take the 14.9 km route via Hosur Rd and Dr Rajkumar Rd, watching for ongoing roadworks on New Mico Rd and Dr Rajkumar Rd.", type: "travel", map: dirs("Oru Vadakkan Cafe, Koramangala, Bengaluru", "Orion Mall, Rajajinagar, Bengaluru") },
        { time: "12:15–4:15 PM", title: "Afternoon & Lunch at Orion Mall", duration: "4h", subtitle: "4.5★ · Shopping mall. Arrive early afternoon before the evening Christmas rush peaks, and grab lunch at the food court or lakeside restaurants.", type: "place", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSZ0ryEL07UHIU1emFfOM8seHltrQ9fz3_unAitwaReSYPlxiEekNz8twET&s=10", map: "https://maps.app.goo.gl/bJuy78FvukbfWAk7A" },
        { time: "4:15–5:00 PM", title: "Ride North to Hebbal", duration: "20m", subtitle: "🏍️ Orion Mall → Phoenix Mall Of Asia via Bellary Rd. Follow Bellary Rd north for 10.8 km, allowing a 10–15 minute buffer for Bellary Rd roadworks and festive mall bottlenecks.", type: "travel", map: dirs("Orion Mall, Rajajinagar, Bengaluru", "Phoenix Mall of Asia, Bengaluru") },
        { time: "5:00–9:30 PM", title: "Christmas Lights & Dinner at Phoenix Mall Of Asia", duration: "4h 30m", subtitle: "4.4★ · Shopping mall. Catch the large Christmas tree installations and festive displays before having dinner inside; remember you have a 45–60 minute night ride back south afterward.", type: "christmas", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSi_K4m7l4IEceGQYP03OZhSjisP6e0vPgiUXSFbzvTqhzsTC-gEHnUcHU&s=10", map: "https://maps.app.goo.gl/W9hMdvBFAmjaSEef9", note: "Open until 11 PM." }
      ]
    },
    {
      id: "day-2", label: "Day 2", date: "Saturday · 26 December",
      title: "Whitefield Fields & Koramangala Feast",
      description: "An early sunrise start is essential for the flower farm before you loop back toward Madiwala and Koramangala for mandi, evening coffee and late-night street food.",
      coverImage: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ9fn884EXEUsnRatrdLVGN4t0l9ITD4pk-ReMGY4xOn4cnHVoYYx08hIM&s=10",
      stops: [
        { time: "5:15–6:00 AM", title: "Sunrise Ride to Whitefield", duration: "37m", subtitle: "🏍️ Madiwala → Lavender farm via Sarjapur–Marathahalli Rd (14.2 km). Leave Madiwala by 5:15 AM to catch the morning mist and soft light; a bike is ideal for the rough approach road. Collision reported on Kadubeesanahalli Rd.", type: "travel", map: dirs("Madiwala, Bengaluru", "Lavender farm, Whitefield, Bengaluru") },
        { time: "6:00–8:30 AM", title: "Morning Walk at Lavender farm", duration: "2h 30m", subtitle: "4.4★ · Park. This seasonal purple aster field opens in a 6 AM–9 AM morning window with a ₹100–₹200 cash entry fee.", type: "place", badge: "Cash entry", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSGcnOK1wsrOlDbl-JNms829PN59rp-wguzTb-AVA4u2rcBJH_8gNIGba5C&s=10", map: "https://maps.app.goo.gl/P9Rs7cBqF1WVgZhD7" },
        { time: "8:30–11:30 AM", title: "Optional AECS Layout Detour", duration: "5 km", subtitle: "Since Paris Panini and Corner House open at 11:30 AM, take this 5 km AECS Layout detour first and grab an early coffee before brunch.", type: "place", badge: "Optional", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSQzvBxnz-AMdc6--BlAd6Btwfge4LRYbQEf2NepB7Lc2XMWgfi-Q_QTUo&s=10", map: "https://maps.app.goo.gl/CsX8urkAY5aKsNDy6", video: "https://www.instagram.com/reels/DVEOH9Okx9D/", note: "Peak bloom is between February and March (lasting roughly two to three weeks). Visiting in mid-December means you will likely see green foliage rather than full pink canopies." },
        { time: "11:30 AM – 12:30 PM", title: "Early Brunch option: Paris Panini - Gourmet Sandwiches & Wraps, Whitefield", subtitle: "4.6★ · ₹200–1,000 · French. Closes 11:30 PM.", type: "food", badge: "Optional", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTiTvfrr1jXB4fie2sumNxSexHoqq_orASQK15IkDZr9R0hZnM2aBrmjZ0&s=10", map: "https://maps.app.goo.gl/xBT4qHwy6Qxy8FPn7", note: "Opens at 11:30 AM." },
        { time: "11:30 AM – 12:30 PM", title: "Early Brunch option: Corner House", subtitle: "Ice cream and dessert alternative to Paris Panini.", type: "food", badge: "Optional", image: "https://b.zmtcdn.com/data/pictures/8/20829238/199b5866569d7a2cc038972941738bbb.jpg", map: "https://maps.app.goo.gl/3sm6oavwPAMB532c8", video: ["https://www.instagram.com/reel/DTUrGtqkxQq/", "https://www.instagram.com/p/DgkSsXIyHWA/"], note: "Opens at 11:30 AM." },
        { time: "1:30–4:30 PM", title: "Mandi Lunch Or Rest in Madiwala", duration: "3h", subtitle: "Nahdi Mandi Restaurant Bangalore · 4.4★ · ₹200–400 · Yemenite. Ride back to Madiwala for tender grilled mutton mandi (or head nearby to Zafaran or Arabian Mandi Nights for beef mandi), then rest up.", type: "food", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT_aMEEdmZPYBOogXWyQaTU42EZ9_oszwOByHSj6nsx5h3L7Ln5stGpiuo&s=10", map: "https://maps.app.goo.gl/YLRvHLYbhZm3sMaRA", note: "Opens at 12:30 PM." },
        { time: "5:30–7:00 PM", title: "Evening Coffee at Helen’s Place", duration: "1h 30m", subtitle: "4.4★ · ₹800–2,000 · Bar. Helen’s Place is on the Outer Ring Road in Marathahalli (about 12 km from Madiwala). Go around 5:30 PM before Saturday night crowds pack the venue.", type: "food", image: "https://dt4l9bx31tioh.cloudfront.net/eazymedia/restaurant/701262/restaurant420251027054551.jpg", map: "https://maps.app.goo.gl/w2JimArwxukBPeqN7", note: "Opens at 12 PM." },
        { time: "8:00–10:30 PM", title: "Koramangala Food Street & Dinner at AL-DAAZ", duration: "2h 30m", subtitle: "4.3★ · ₹200–600 · Eclectic. Stroll Koramangala Food Street for snacks, grab dinner at Al-Daaz, and finish with dessert at 2 Rabbits Bakes rather than Basque Bakery.", type: "food", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRP4NGoTRSnd9b9Km6HxqyYqX-7_eeJgNfiVHOPUrdBCf8kO6eSRsRQM-4&s=10", map: "https://maps.app.goo.gl/xSHZToXKKLr7dq299", note: "Opens at 2 PM on Friday and 12 PM on other days." },
        { time: "8:00–10:30 PM", title: "Dessert: 2 Rabbits Bakes", subtitle: "4.5★ · Recommended dessert stop.", type: "food", badge: "Option 1", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSGslx6-EFAvFDrA9yWB6IZq0tsO0L1uKoQ_3lEKnq7dK6Nk2TflGz3uhc9&s=10", map: "https://maps.app.goo.gl/MiNNGbhHcWDz6rVP7" },
        { time: "8:00–10:30 PM", title: "Dessert alternative: Basque Bakery", badge: "Option 2", subtitle: "2.9★ · Lower rated, so 2 Rabbits Bakes is the better pick.", type: "food", image: "https://content3.jdmagicbox.com/v2/comp/bangalore/e8/080pxx80.xx80.240105020100.v1e8/catalogue/basque-bakery-hosur-road-bangalore-bakery-food-home-delivery-9fglxiimi7.jpg", map: "https://maps.app.goo.gl/VdwVWzBuRf7KHCsE9" }
      ]
    },
    {
      id: "day-3", label: "Day 3", date: "Sunday · 27 December",
      title: "Central Bengaluru & Shopping Streets",
      description: "Keep your bike parked near Cubbon Park or UB City so you can cover central Bengaluru's walkable loop without getting stuck in Sunday evening CBD gridlock.",
      coverImage: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQQoonm7vdIXRvbhOLEm-C5ZKDO_7HjRTS6vK9tQ0DroLWYqmJb03N-V9Q&s=10",
      stops: [
        { time: "8:30–10:00 AM", title: "Sunday Breakfast at The Hole In The Wall Cafe", duration: "1h 30m", subtitle: "4.3★ · ₹400–600 · Cafe. Arrive by 8:30 AM to beat the heavy Sunday morning brunch queue (this cafe was closed on Dec 25, so Day 3 is the right call).", type: "food", image: "https://img.metrofare.in/ChIJy9Ry9GcUrjsRlAT3TuW94lE/the-hole-in-the-wall-cafe-01.jpg", map: "https://maps.app.goo.gl/2hEEykuEJzZ5K5WZ8" },
        { time: "10:00–10:30 AM", title: "Ride to Central Bengaluru", duration: "21m", subtitle: "🏍️ Koramangala → Sri Chamarajendra Park via Adugodi Main Rd. Take the 7.6 km ride via Adugodi Main Rd and Kasturba Rd to reach the park before midday sun.", type: "travel", map: dirs("The Hole In The Wall Cafe, Koramangala, Bengaluru", "Cubbon Park, Bengaluru") },
        { time: "10:30 AM–12:30 PM", title: "Morning Stroll in Cubbon Park", duration: "2h", subtitle: "4.6★ · Art center. Walk the shaded bamboo groves and tree-lined avenues while the Sunday morning crowd is still relaxed.", type: "place", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRzw_67Arx-K1riwRTgbYuO5_VWSHHoPJASa6F3DEBUdG9OlnrVIByzMeI6&s=10", map: "https://maps.app.goo.gl/F228Sg18jBayDBcc7" },
        { time: "12:45–2:30 PM", title: "Lunch Option : Lunch near Church Street: Meghana Foods Residency Road", duration: "1h 45m", subtitle: "4.3★ · ₹400–600 · Andhra. Choose Meghana Foods for spicy Andhra biryani, Paris Panini for grilled sandwiches, or Pachu Rolls for a quick, budget-friendly jumbo roll.", type: "food", badge: "Option 2", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcToRkBJxWMT0iSgjUwv5fx-W9ljK2sSGIfTobd1wTwmrj-b5Wfj4Njb0i0&s=10", map: "https://maps.app.goo.gl/BfAxqZQfUQbZWvbUA", note: "Opens at 11:30 AM." },
        { time: "12:45–2:30 PM", title: "Lunch option: Paris Panini", subtitle: "Grilled sandwiches and wraps.", type: "food", badge: "Option 1", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTiTvfrr1jXB4fie2sumNxSexHoqq_orASQK15IkDZr9R0hZnM2aBrmjZ0&s=10", map: "https://maps.app.goo.gl/xBT4qHwy6Qxy8FPn7" },
        { time: "12:45–2:30 PM", title: "Lunch option: Pachu Rolls", subtitle: "A quick, budget-friendly jumbo roll.", type: "food", badge: "Option 3", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT75lMFAOeY11tIMAERxcIH_SKUcauTmN6l_n9OzjZq-jptkGEsBie8-zc&s=10", map: "https://maps.app.goo.gl/GDWUjQwfKQdSZMsx6", note: "Opens at 12 PM." },
        { time: "3:00–5:30 PM", title: "Afternoon Window Shopping at UB City", duration: "2h 30m", subtitle: "4.5★ · Shopping mall. Cool off indoors and browse the luxury galleries and open-air piazza before heading out to the street markets.", type: "place", image: "https://d2rdhxfof4qmbb.cloudfront.net/wp-content/uploads/2024/03/tirth-jivani-PtgFY1MvHVY-unsplash.jpg", map: "https://maps.app.goo.gl/sg1hkqfxWxitWnSj8" },
        { time: "6:00–8:30 PM", title: "Evening Lights on Church Street & Commercial Street", duration: "2h 30m", subtitle: "4.4★ · Notable street. Expect dense holiday crowds and strict no-parking zones around MG Road and Church Street. Park in a designated lot and walk between Church Street and Commercial Street.", type: "christmas", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSSwV0cdEdIaYV8q5xi7V85SaU5cOObHKqbgeg7eM7TG6cQQteAanG5GouG&s=10", map: "https://maps.app.goo.gl/9aK45oUq89LALjVw7" },
        { time: "9:15–10:30 PM", title: "Dinner at Halt foodcourt in Madiwala", duration: "1h 15m", subtitle: "4.4★ · ₹1–1,200 · Food court. Head back to BTM/Madiwala early enough to pack and get a few hours of sleep before your 2:30 AM airport departure.", type: "food", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQgR3J3lHGu0pAJJ8qx7CLhT8t-ZEF-Yvka7KzB1irSd9gSNBYZGw0UD_8&s=10", map: "https://maps.app.goo.gl/9dooauYPExDoXtz29", note: "Open until 1 AM." }
      ]
    },
    {
      id: "day-4", label: "Day 4", date: "Monday · 28 December",
      title: "Pre-Dawn Airport Transfer",
      description: "Leaving at 2:30 AM puts you well ahead of morning traffic and ensures you reach the terminal before 4:00 AM.",
      coverImage: photo("photo-1436491865332-7a61a109cc05"),
      stops: [
        { time: "2:30–3:30 AM", title: "Cab to Kempegowda International Airport", duration: "45–70m", subtitle: "🚕 Madiwala → Terminal 1 via Bellary Rd (40.6 km, ₹120 tolls). Book an Uber or Ola cab rather than a Rapido bike taxi since your sister will have luggage and overnight highway winds are chilly. The drive takes 45–70 minutes in light pre-dawn traffic.", type: "travel", map: dirs("Madiwala, Bengaluru", "Kempegowda International Airport Terminal 1") },
        { time: "3:30 AM", title: "Arrive at Kempegowda International Airport Bengaluru", subtitle: "4.6★ · International airport. Drop off directly at the departures ramp before 4:00 AM for smooth check-in and security clearance.", type: "highlight", image: "https://bengaluruprayana.com/wp-content/uploads/2024/01/Terminal-2-Kempegowda-International-Airport.jpeg", map: "https://maps.app.goo.gl/awoVFcrX8g1AaGYq6" }
      ]
    }
  ],
  instagram: [
    { label: "le.bangalore", url: "https://www.instagram.com/le.bangalore/" },
    { label: "resagula_blog", url: "https://www.instagram.com/resagula_blog/?g=5" },
    { label: "ibengaluru", url: "https://www.instagram.com/ibengaluru/" },
    { label: "heybengaluru_", url: "https://www.instagram.com/heybengaluru_/" }
  ]
};
