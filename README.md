# Bengaluru Family Christmas · 2026

Static HTML/CSS/JavaScript trip planner for 25–28 December 2026.

## Edit here

Normally edit only:

`js/itinerary.js`

Each stop supports:

- `time`
- `title`
- `duration`
- `subtitle`
- `type`
- `image`
- `map`
- `video`
- `badge`

Example:

```js
{
  time: "10:00–11:00 AM",
  title: "My Place",
  duration: "1h",
  subtitle: "Family visit.",
  type: "place",
  image: "https://example.com/photo.jpg",
  map: "https://www.google.com/maps/search/?api=1&query=My+Place",
  video: "https://www.youtube.com/watch?v=YOUR_ID"
}
```

## Image and video URLs

In `js/itinerary.js`, any full URL (any host) or local path is used as-is:

```js
image: photo("https://example.com/pic.jpg")   // any URL
image: photo("images/lalbagh.jpg")            // local file
image: photo("photo-1512389142860-9c449e58a543") // Unsplash id (still works)
image: randomPhoto("lalbagh")                 // random but stable image per seed
image: randomPhoto()                          // different random image each load
video: yt("https://vimeo.com/123456")         // any video URL
video: yt("Nandi Hills sunrise")              // plain text = YouTube search
```

Change `RANDOM_IMAGE_URL` to use a different random-image service. The hero background is `HERO_IMAGE`.
If an image fails to load, a random placeholder is shown instead.

## Run

No npm or backend is required. Open `index.html` directly, or use VS Code Live Server.

## Local photos

Put photos in `images/` and use paths such as:

```js
image: "images/lalbagh.jpg"
```

## Important venue labels

The itinerary keeps these exact labels from the plan:

- Big Bay
- Gufha Kumarapark
- Aquarium Paradise

Verify final map pins and booking details before departure.

## Hosting

The project is static and can be hosted on GitHub Pages.
