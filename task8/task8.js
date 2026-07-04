// Generator function
function* playlistGenerator() {
  yield "Video 1";
  yield "Video 2";
  yield "Video 3";
  yield "Video 4";
  return "Playlist Completed";
}

function playPlaylist() {
  let output = "";
  const playlist = playlistGenerator();

  let nextVideo = playlist.next();
  while (!nextVideo.done) {
    output += nextVideo.value + "<br>";
    nextVideo = playlist.next();
  }

  output += nextVideo.value;

  document.getElementById("output").innerHTML = output;
}