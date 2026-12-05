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
  title: "Bengaluru Family Christmas",
  dates: "25–28 December 2026",
  base: "Madiwala",
  location: "Bengaluru, Karnataka",
  description: "A relaxed family Christmas itinerary covering gardens, heritage, sunrise, wildlife, food, Christmas lights and Bengaluru shopping.",
  overview: "Four days, one home base and a mix of classic sights, family-friendly stops and Christmas atmosphere.",
  stats: [
    { value: "4", label: "Days" },
    { value: "25–28", label: "December" },
    { value: "Madiwala", label: "Base" },
    { value: "🎄", label: "Christmas trip" }
  ],
  quickMaps: [
    { label: "Madiwala", url: maps("Madiwala, Bengaluru") },
    { label: "Nandi Hills", url: maps("Nandi Hills, Karnataka") },
    { label: "Bannerghatta", url: maps("Bannerghatta Biological Park") },
    { label: "Church Street", url: maps("Church Street, Bengaluru") }
  ],
  days: [
    {
      id: "day-1", label: "Day 1", date: "Friday · 25 December",
      title: "Christmas in Central Bengaluru",
      description: "Heritage sights by day, then Church Street and Commercial Street Christmas lights.",
      coverImage: "https://th-i.thgim.com/public/incoming/wtepom/article66288838.ece/alternates/FREE_1200/IMG_Christmas_and_New_Ye_1_1_IKAKQQLC.jpg",
      stops: [
        { time: "7:15–7:55 AM", title: "Breakfast at Madiwala", duration: "40m", subtitle: "Start the day with breakfast close to the base.", type: "food", image: 'https://i.pinimg.com/originals/77/21/2d/77212dcfec010f206fbf4fed31984c83.jpg', map: 'https://maps.app.goo.gl/aKRrb37q12qvFS7f7' },
        { time: "7:55–8:45 AM", title: "Madiwala → Lalbagh + parking", duration: "~50m", subtitle: "🚕 Travel", type: "travel", map: dirs("Madiwala, Bengaluru", "Lalbagh Botanical Garden") },
        { time: "8:45–10:45 AM", title: "Lalbagh", duration: "2h", subtitle: "Relaxed sightseeing and a slow family walk.", type: "place", image: "https://upload.wikimedia.org/wikipedia/commons/d/d5/Glasshouse_and_fountain_at_lalbagh.jpg?utm_source=en.wikipedia.org&utm_campaign=index&utm_content=original", map: "https://maps.app.goo.gl/RK7TLdhsKBytnnreA" },
        { time: "10:45–11:15 AM", title: "Lalbagh → Bangalore Fort + parking", duration: "~30m", subtitle: "🚕 Travel", type: "travel", map: dirs("Lalbagh Botanical Garden", "Bangalore Fort") },
        { time: "11:15–11:45 AM", title: "Bangalore Fort", duration: "30m", subtitle: "Short heritage stop.", type: "place", image: "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/1b/6b/f1/97/caption.jpg?w=1200&h=-1&s=1", map: "https://maps.app.goo.gl/RJeqGNwHJ87uDrQY7" },
        { time: "11:45–11:50 AM", title: "Fort → Tipu Sultan Summer Palace", duration: "5m", subtitle: "🚶 Short walk", type: "travel", map: dirs("Bangalore Fort", "Tipu Sultan Summer Palace") },
        { time: "11:50 AM–12:35 PM", title: "Tipu Sultan Summer Palace", duration: "45m", subtitle: "Heritage visit and family photos.", type: "place", image: "https://dq1q7qkthxkc0.cloudfront.net/StaticMedia/dd1dc4a7-4e39-441f-91ae-b7350447b68c.jpg", map: "https://maps.app.goo.gl/wEJShmj2fznfZQgY6" },
        { time: "12:35–1:10 PM", title: "Tipu Palace → Vidhana Soudha", duration: "~35m", subtitle: "🚕 Travel", type: "travel", map: dirs("Tipu Sultan Summer Palace", "Vidhana Soudha") },
        { time: "1:10–1:35 PM", title: "Vidhana Soudha", duration: "25m", subtitle: "Exterior and photo stop.", type: "place", image: "https://img.magnific.com/premium-photo/vidhana-soudha-bangalore-landmark-government-building-geometric_1695091-713.jpg?semt=ais_hybrid&w=740&q=80", map: "https://maps.app.goo.gl/ZFytJAAAJjhc2xZ77" },
        { time: "1:35–2:15 PM", title: "Vidhana Soudha → UB City + parking", duration: "~40m", subtitle: "🚕 Travel", type: "travel", map: dirs("Vidhana Soudha", "UB City Bengaluru") },
        { time: "2:15–3:30 PM", title: "Lunch at Meghana Biryani (Near UB City)", duration: "1h 15m", subtitle: "Lunch and family break.", type: "food", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRhZnqzz19z9j-xOZaCSlZXL3LYinBLiWXJ1p9vUePd-abeurIQA0RElJY&s=10", map: "https://maps.app.goo.gl/DZWgfPPHBBjvwjT67" },
        { time: "3:30–4:10 PM", title: "UB City", duration: "40m", subtitle: "Rest, coffee and a relaxed walk.", type: "place", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSZJPqBlf7022PVpmIh4xAM1-z-Mq_r-u4_T-ew-YWlahfztNGOKX8gA8g&s=10", map: "https://maps.app.goo.gl/sTyhAE8PBryXudi78" },
        { time: "4:10–4:35 PM", title: "Move toward accessible CBD drop-off point", duration: "~25m", subtitle: "🚕 Travel", type: "travel" },
        { time: "4:35–6:45 PM", title: "Church Street", duration: "2h 10m", subtitle: "Lights, shops, photos and Christmas atmosphere.", type: "christmas", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQhQsEKTIvZidtSAcKjYvdcaGnw6S0lP_zpmWg7a1QjdNuUhtwDHMz_lFhc&s=10", map: "https://maps.app.goo.gl/yPp1zMCL4Lsp76Zw8", video: yt("Church Street Bengaluru Christmas") },
        { time: "6:45–7:40 PM", title: "Commercial Street", duration: "55m", subtitle: "Keep the evening relaxed and enjoy the lights.", type: "christmas", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTagyhtNAPOwF5VmdYrJ7cxro1udOn6_kWu-w3pgzDEWPlZJdCKKNZt27A&s=10", map: "https://maps.app.goo.gl/VN7eZhUNQES93rkR6" },
        { time: "7:40–8:20 PM", title: "Move away from crowded zone", duration: "40m", subtitle: "Walk toward the predetermined dinner / pickup area.", type: "travel" },
        { time: "8:20–9:50 PM", title: "Christmas dinner (Halt Food Street)", duration: "1h 30m", subtitle: "Pre-booked dinner.", type: "food", badge: "Pre-booked", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRrOT8yvDskqg5s8gpGcQb8PG9tQ-04L7JhqaMjYtary0HkMZ2r7cv0KYM&s=10", map: "https://maps.app.goo.gl/wVApd3fQqzAUwu5m6" },
        { time: "9:50–10:40 PM", title: "Dinner → Madiwala", duration: "~50m", subtitle: "🚕 Return to base.", type: "travel", map: dirs("Church Street Bengaluru", "Madiwala Bengaluru") }
      ]
    },
    {
      id: "day-2", label: "Day 2", date: "Saturday · 26 December",
      title: "Sunrise, Palace & North Bengaluru",
      description: "An early start for Nandi Hills, followed by breakfast, Bangalore Palace, your North Bengaluru stops and Mall of Asia.",
      coverImage: "https://static.india.com/wp-content/uploads/2024/12/Nandi-Hills-1.jpg?impolicy=Medium_Widthonly&w=400&h=800",
      stops: [
        { time: "3:15–3:30 AM", title: "Wake up / get ready", duration: "15m", subtitle: "Early start.", type: "start" },
        { time: "3:30–3:45 AM", title: "Leave Madiwala → Nandi Hills", subtitle: "🚕 Depart.", type: "travel", map: dirs("Madiwala Bengaluru", "Nandi Hills") },
        { time: "3:45–5:30 AM", title: "Drive to Nandi Hills + base / entry queue", duration: "~1h 45m", subtitle: "🚕 Travel", type: "travel", map: dirs("Madiwala Bengaluru", "Nandi Hills") },
        { time: "5:30–6:00 AM", title: "Arrival, parking & entry / wait", duration: "30m", subtitle: "Settle in before sunrise.", type: "place", map: maps("Nandi Hills Karnataka") },
        { time: "6:00–9:15 AM", title: "Reach viewpoint", duration: "3h 15m", subtitle: "Find a comfortable family viewing spot.", type: "place", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQbOyl5qAxyuUlX9puQUq4DzjUWOWzb7dgAH3D8t1iGUlRwsAxSpEVviGr1&s=10", map: "https://maps.app.goo.gl/JBPktH8rJaWJwbFFA" },
        { time: "9:15–10:00 AM", title: "Nandi Hills → Big Bay", duration: "~45m", subtitle: "🚕 Travel", type: "travel", map: dirs("Nandi Hills", "Big Bay Karnataka") },
        { time: "10:00–10:45 AM", title: "Breakfast at Big Bay", duration: "45m", subtitle: "Breakfast stop.", type: "food", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTmKu1x_dbPm7qZxI56SYpxWrry3Ke4pp7ycrQkHSeQH0bk30mZ-jPgyco&s=10", map: "https://maps.app.goo.gl/doGvghcwqn7nRSWPA", video: yt("Big Bay Bengaluru") },
        { time: "10:45–11:45 AM", title: "Big Bay → Bangalore Palace", duration: "~1h", subtitle: "🚕 Travel", type: "travel", map: dirs("Big Bay Karnataka", "Bangalore Palace") },
        { time: "11:45 AM–1:45 PM", title: "Bangalore Palace", duration: "2h", subtitle: "Relaxed visit.", type: "place", image: "https://bangaloretourism.in/images/v2/headers/bangalore-palace-timings-entry-fee-bangalore-tourism-header-cr-amit-rawat.jpg", map: "https://maps.app.goo.gl/TTHNTLAVQPsLY9269" },
        { time: "1:45–2:15 PM", title: "Bangalore Palace → Gufha Kumarapark", duration: "~30m", subtitle: "🚕 Travel", type: "travel", map: dirs("Bangalore Palace", "Gufha Kumarapark Bengaluru") },
        { time: "2:15–3:30 PM", title: "Lunch at Gufha Kumarapark", duration: "1h 15m", subtitle: "Lunch + AC / rest.", type: "food", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRJM6oYUepF9xVtc6sweab-Ej9B_AkcCOak53BBT0ldgnfMEoM6CuBSHjz3&s=10", map: "https://maps.app.goo.gl/NZFWAuom1pyW9H3W8", video: yt("Gufha Kumarapark Bengaluru") },
        { time: "3:30–4:00 PM", title: "Gufha → Aquarium Paradise", duration: "~30m", subtitle: "🚕 Travel", type: "travel", map: dirs("Gufha Kumarapark Bengaluru", "Aquarium Paradise Bengaluru") },
        { time: "4:00–5:45 PM", title: "Aquarium Paradise", duration: "1h 45m", subtitle: "Family aquarium visit.", type: "place", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSH_FXx2HP38PwfEo4VpwdAyMGCFm6WM733gxBiOuo9QwjB1U82r3AMkCA&s=10", map: "https://maps.app.goo.gl/CCZ9SmzdAjXYLBbH9", video: yt("Aquarium Paradise Bengaluru") },
        { time: "5:45–6:30 PM", title: "Aquarium Paradise → Mall of Asia", duration: "~45m", subtitle: "🚕 Travel", type: "travel", map: dirs("Aquarium Paradise Bengaluru", "Mall of Asia Bengaluru") },
        { time: "6:30–8:00 PM", title: "Mall of Asia + early dinner", duration: "1h 30m", subtitle: "Shopping, dinner and a slower finish.", type: "food", image: "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/2f/00/9f/eb/caption.jpg?w=1100&h=1100&s=1", map: "https://maps.app.goo.gl/YnfqUasZJnvGMuEJA" },
        { time: "8:00–10:00 PM", title: "Mall of Asia → Madiwala", duration: "~1h 45m–2h", subtitle: "🚕 Return to base.", type: "travel", map: dirs("Mall of Asia Bengaluru", "Madiwala Bengaluru") }
      ]
    },
    {
      id: "day-3", label: "Day 3", date: "Sunday · 27 December",
      title: "Wildlife, Rest & Koramangala",
      description: "A family wildlife morning, an afternoon recharge at Madiwala, then snacks and dinner in Koramangala.",
      coverImage: "https://images.staybook.in/things-to-do/private-bannerghatta-national-park-day-excursion/03.jpg",
      stops: [
        { time: "7:15–8:00 AM", title: "Breakfast at Madiwala", duration: "45m", subtitle: "Breakfast before the wildlife morning.", type: "food", image: "https://www.fromvalerieskitchen.com/wordpress/wp-content/uploads/2026/05/smoked-beef-ribs-40.jpg", map: "https://maps.app.goo.gl/g4gFZBwpytw356Qs9" },
        { time: "8:15–9:15 AM", title: "Madiwala → Bannerghatta Biological Park", duration: "~1h", subtitle: "🚕 Travel", type: "travel", map: dirs("Madiwala Bengaluru", "Bannerghatta Biological Park") },
        { time: "9:15–10:00 AM", title: "Parking + entry preparation", duration: "45m", subtitle: "Tickets and entry.", type: "start", map: "https://maps.app.goo.gl/xR38c6UVLyb3dsmE7" },
        { time: "10:00–10:50 AM", title: "AC Safari", duration: "50m", subtitle: "Pre-booked AC Safari.", type: "highlight", badge: "Pre-booked", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ18RWOFKuAncCp--SgcNNS2irOODvKiWbYB0Cq5b0XQUt_QUupc61zE0Y&s=10", video: yt("Bannerghatta Biological Park AC Safari") },
        { time: "10:50 AM–1:30 PM", title: "Zoo + Butterfly Park", duration: "2h 40m", subtitle: "Relaxed sightseeing after the safari.", type: "place", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTuaocx2slIDhE081m_CAWabn2ORSQ438L47_FDZQKOZ3SFaVzblcmSkwA-&s=10" },
        { time: "1:30–2:30 PM", title: "Lunch at Platform 65", duration: "1h", subtitle: "Family lunch.", type: "food", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRbn_39esclFTYMSLRtwN4x52ggWHWcMYDKH5E599t2IgtoUvH7zgTOT9e2&s=10", map: "https://maps.app.goo.gl/o4eQ5wQSwzUWH3Xo6" },
        { time: "2:30–3:30 PM", title: "Bannerghatta → Madiwala", duration: "~1h", subtitle: "🚕 Travel", type: "travel", map: dirs("Bannerghatta Biological Park", "Madiwala Bengaluru") },
        { time: "3:30–5:00 PM", title: "Rest at Madiwala", duration: "1h 30m", subtitle: "Protected downtime for the family.", type: "rest" },
        { time: "5:00–5:40 PM", title: "Madiwala → Koramangala", duration: "~40m", subtitle: "🚕 Travel", type: "travel", map: dirs("Madiwala Bengaluru", "Koramangala Bengaluru") },
        { time: "5:40–7:30 PM", title: "Koramangala Food Street + snacks", duration: "1h 50m", subtitle: "Street-food stop and evening walk.", type: "food", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTIDTf5Ht4ReYnIlodhmeCUIi0fYZZqf02jfYj3xGOGLQ6ETbosFKj70-Nz&s=10", map: "https://maps.app.goo.gl/8jph4bwixuUNhEJY8" },
        { time: "7:30–8:00 PM", title: "Food Street → dinner", duration: "~30m", subtitle: "🚕 Travel", type: "travel" },
        { time: "8:00–9:30 PM", title: "Dinner at AL-DAAZ Koramangala", duration: "1h 30m", subtitle: "Dinner.", type: "food", image: "https://b.zmtcdn.com/data/pictures/8/20725868/2f85787dda4e9c1c420785a02bb9225c.jpg", map: "https://maps.app.goo.gl/sKrJaBnzzSDQCAyD7" },
        { time: "9:30–10:00 PM", title: "Return to Madiwala", duration: "~30m", subtitle: "🚕 Final return.", type: "travel", map: dirs("AL-DAAZ Koramangala", "Madiwala Bengaluru") }
      ]
    },
    {
      id: "day-4", label: "Day 4", date: "Monday · 28 December",
      title: "Airport",
      description: "A very early departure. Pack breakfast the night before and keep cup noodles ready as planned.",
      coverImage: photo("photo-1436491865332-7a61a109cc05"),
      stops: [
        { time: "2:30 AM", title: "Leave Madiwala", subtitle: "Pack breakfast. At least keep cup noodles ready.", type: "travel", map: dirs("Madiwala Bengaluru", "Kempegowda International Airport Terminal 1") },
        { time: "4:00 AM", title: "Arrive at Airport Terminal 1", subtitle: "End of trip.", type: "highlight", image: "https://bengaluruprayana.com/wp-content/uploads/2024/01/Terminal-2-Kempegowda-International-Airport.jpeg", map: "https://maps.app.goo.gl/awoVFcrX8g1AaGYq6" }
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
