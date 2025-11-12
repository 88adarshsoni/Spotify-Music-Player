const playlist = document.getElementById("playlist");
const addSongBtn = document.getElementById("addSongBtn");
const audio = document.getElementById("audio");
const songTitle = document.getElementById("song-title");

// get current logged-in user
const currentUser = sessionStorage.getItem("myspotify_logged_in");

// load songs from localStorage for that user
let userSongs = JSON.parse(localStorage.getItem("songs_" + currentUser)) || [];

// 🎶 display playlist
function displayPlaylist() {
  playlist.innerHTML = "";
  if (userSongs.length === 0) {
    playlist.innerHTML = "<p>No songs added yet 🎵</p>";
    return;
  }

  userSongs.forEach((song, index) => {
    const div = document.createElement("div");
    div.classList.add("song-item");
    div.innerHTML = `
      <p>${song.name}</p>
      <div>
        <button onclick="playSong(${index})">▶️ Play</button>
        <button onclick="removeSong(${index})" style="margin-left:5px;">❌ Remove</button>
      </div>
    `;
    playlist.appendChild(div);
  });
}

// ▶️ play song
function playSong(index) {
  audio.src = userSongs[index].url;
  audio.play();
  songTitle.textContent = `Playing: ${userSongs[index].name}`;
}

// ❌ remove song
function removeSong(index) {
  if (confirm(`Remove "${userSongs[index].name}" from playlist?`)) {
    userSongs.splice(index, 1);
    localStorage.setItem("songs_" + currentUser, JSON.stringify(userSongs));
    displayPlaylist();
  }
}

// ➕ add song
addSongBtn.addEventListener("click", () => {
  const name = document.getElementById("songName").value.trim();
  const fileInput = document.getElementById("songFile");

  if (!name) return alert("Enter song title");

  let url = "";
  if (fileInput.files.length > 0) {
    url = URL.createObjectURL(fileInput.files[0]);
  } else {
    const onlineUrl = prompt("Enter online song URL (mp3 link):");
    if (!onlineUrl) return;
    url = onlineUrl;
  }

  userSongs.push({ name, url });
  localStorage.setItem("songs_" + currentUser, JSON.stringify(userSongs));
  displayPlaylist();
});

// initialize
displayPlaylist();
