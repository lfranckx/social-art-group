/* Portfolio items can be any of:
   { src: "/artists/x/1.webp" }            image (jpg/png/webp/avif)
   { src: "/artists/x/loop.gif" }          animated GIF (plays like an image)
   { src: "/artists/x/clip.mp4", poster }  video file (mp4/webm/mov): silent loop in the grid, full player in the viewer
   { embed: "https://player.vimeo.com/video/123", poster }  Vimeo / YouTube embed: poster in the grid, player in the viewer
   Add `ratio` (width/height) for exact sizing and `caption` for a credit. */
export const isVideo = (it) => it.type === "video" || /\.(mp4|webm|mov|m4v)(\?|$)/i.test(it.src || "");
export const isEmbed = (it) => !!it.embed;
