const audio = document.getElementById("audio");

const playButton = document.getElementById("play");
const previousButton = document.getElementById("previous");
const nextButton = document.getElementById("next");
const repeat = document.getElementById("repeat");
const likeBtn = document.getElementById("like-btn");
const playlistAddBtn = document.getElementById("playlist-add-btn");

const progressBar = document.getElementById("progress-bar");
const currentTime = document.getElementById("current-time");
const duration = document.getElementById("duration");

const fullscreenProgressBar = document.getElementById("fullscreen-progress-bar");
const fullscreenCurrentTime = document.getElementById("fullscreen-current-time");
const fullscreenDuration = document.getElementById("fullscreen-duration");

const playerCover = document.getElementById("player-cover");
const playerTitle = document.getElementById("player-title");
const playerArtist = document.getElementById("player-artist");

const fullscreenPlayer = document.getElementById("fullscreen-player");
const fullscreenCover = document.getElementById("fullscreen-cover");
const fullscreenTitle = document.getElementById("fullscreen-title");
const fullscreenArtist = document.getElementById("fullscreen-artist");

const closePlayer = document.getElementById("close-player");
const fullscreenPlay = document.getElementById("fullscreen-play");
const fullscreenPrevious = document.getElementById("fullscreen-previous");
const fullscreenNext = document.getElementById("fullscreen-next");
const fullscreenlike = document.getElementById("fullscreen-like");
const shuffle = document.getElementById("shuffle");
const searchInput =document.getElementById("search-input");

const homeLink = document.getElementById("home-link");
const searchLink = document.getElementById("search-link");

const favoritesLink = document.getElementById("favorites-link");
const playlistLink = document.getElementById("playlist-link");

const homeSection = document.getElementById("home-section");
const searchSection = document.getElementById("search-section");

const libraryLink = document.getElementById("libray-link");
const librarySection = document.getElementById("library-section");

const favoritesCard = document.getElementById("favorites-card");
const favoritesSection = document.getElementById("favorites-section");
const favoritesResults = document.getElementById("favorites-results");

const playlistCard = document.getElementById("playlist-card");
const playlistSection = document.getElementById("playlist-section");
const playlistResults = document.getElementById("playlist-results");

const songs = [
    {
        title: "Harry Potter Theme",
        artist: "John Williams",
        audio: "songs/song1.mpeg",
        cover: "images/song1.jpeg"
    },
    {
        title: "One Piece Theme",
        artist: "Hiroshi Kitadani",
        audio: "songs/song2.mp3",
        cover: "images/song2.jpg"
    },
    {
        title: "Ye Maya Chesave",
        artist: "Chinmayi",
        audio: "songs/song3.mp3",
        cover: "images/song3.jpeg"
    },
    {
        title: "Chinni Gundello",
        artist: "Sathya Yamini",
        audio: "songs/song4.mp3",
        cover: "images/song4.jpeg"
    },
    {
        title: "Rajasaab Theme",
        artist: "Sanjith Hegde",
        audio: "songs/song5.mp3",
        cover: "images/song5.jpeg"
    },
    {
        title: "Thee Thalapathy",
        artist: "Rahul Nambiar",
        audio: "songs/song6.mp3",
        cover: "images/song6.jpeg"
    },
    {
        title: "Prema Swaramulalo",
        artist: "A.R.Rahman",
        audio: "songs/song7.mpeg",
        cover: "images/song7 (1).jpeg",
    },
    {
        title: "OG Firestrom",
        artist: "Thaman.S",
        audio: "songs/song8.mpeg",
        cover: "images/song8.jpeg"
    },
    {
        title: "Ninnu Kori Title Song",
        artist: "Arun Gopan",
        audio: "songs/song9.mp3",
        cover: "images/song9.jpeg"
    },
    {
        title: "Violin Song",
        artist: "David Simon",
        audio: "songs/song10.mp3",
        cover: "images/song10.jpeg"
    },
    {
        title: "Prema Velluva",
        artist: "Mickey",
        audio: "songs/song11.mpeg",
        cover: "images/song11.jpeg"
    },
    {
        title: "My World Is Flying",
        artist: "Devi Sri Prasad",
        audio: "songs/song12.mpeg",
        cover: "images/song12.jpeg"
    },
    {
        title: "Anaganaga Oka Uru",
        artist: "Sherya Ghoshal",
        audio: "songs/song13.mpeg",
        cover: "images/song13.jpeg"
    },
    {
        title: "Fear Song",
        artist: "Anirudh Ravichandhar",
        audio: "songs/song14.mp3",
        cover: "images/song14.jpeg"
    },
    {
        title: "Nee Paata Madhuram",
        artist: "Anirudh Ravichandhar",
        audio: "songs/song15.mpeg",
        cover: "images/song15.jpeg"
    },
    {
        title: "Hey Nenila",
        artist: "Sruthi Ranjani",
        audio: "songs/song16.mp3",
        cover: "images/song16.jpeg"
    },

];

let likedSongs = JSON.parse(localStorage.getItem("likedSongs")) || [];
let playlistSongs = JSON.parse(localStorage.getItem("playlistSongs")) || [];

let currentSong = 0;
let isShuffle = false;
let isRepeat =false;

function loadSong(index) {
    currentSong = index;

    audio.src = songs[currentSong].audio;

    playerCover.src = songs[currentSong].cover;
    playerTitle.textContent = songs[currentSong].title;
    playerArtist.textContent = songs[currentSong].artist;

    fullscreenCover.src = songs[currentSong].cover;
    fullscreenTitle.textContent = songs[currentSong].title;
    fullscreenArtist.textContent = songs[currentSong].artist;

    fullscreenPlayer.style.setProperty(
    "--cover-image",
    `url("${songs[currentSong].cover}")`
);

updateLikeButtons();

function updateLikeButtons() {

    if (likedSongs.includes(currentSong)) {
        likeBtn.textContent = "♥";
        fullscreenlike.textContent = "♥";
    } else {
        likeBtn.textContent = "♡";
        fullscreenlike.textContent = "♡";
    }

}

}

const songCards = document.querySelectorAll(".song-card");

songCards.forEach(function (card) {

    card.addEventListener("click", function () {

        const index = card.dataset.index;

        loadSong(index);

        audio.play();

        playButton.innerHTML = "⏸";

fullscreenCover.src = songs[currentSong].cover;
fullscreenTitle.textContent = songs[currentSong].title;
fullscreenArtist.textContent = songs[currentSong].artist;

fullscreenPlayer.classList.add("active");

fullscreenPlay.innerHTML = "⏸";
    });

});

searchInput.addEventListener("input", function () {

    const searchText = searchInput.value.toLowerCase();
    const searchResults = document.getElementById("search-results");

    searchResults.innerHTML = "";

    songs.forEach(function (song, index) {

        if (
            song.title.toLowerCase().includes(searchText) ||
            song.artist.toLowerCase().includes(searchText)
        ) {

            const card = document.createElement("div");

            card.classList.add("song-card");

            card.innerHTML = `
                <img src="${song.cover}">
                <h3>${song.title}</h3>
                <p>${song.artist}</p>
            `;

            card.addEventListener("click", function () {
                loadSong(index);
                audio.play();
                fullscreenPlayer.classList.add("active");
            });

            searchResults.appendChild(card);
        }

    });

});

playButton.addEventListener("click", function () {

    if (audio.paused) {
        audio.play();
        playButton.innerHTML = "⏸";
    } else {
        audio.pause();
        playButton.innerHTML = "▶";
    }

});

nextButton.addEventListener("click", function () {

    if (isShuffle) {
        

        let randomSong;

        do {
            randomSong = Math.floor(Math.random() * songs.length);
        } while (randomSong === currentSong);

        currentSong = randomSong;

    } else {

        currentSong++;

        if (currentSong >= songs.length) {
            currentSong = 0;
        }
    }

    loadSong(currentSong);
    audio.play();
});

previousButton.addEventListener("click", function () {

    currentSong--;

    // Before Song 1 → go to Song 16
    if (currentSong < 0) {
        currentSong = songs.length - 1;
    }

    loadSong(currentSong);

    audio.play();

    playButton.innerHTML = "⏸";

});

repeat.addEventListener("click", () => {

    isRepeat = !isRepeat;

    if (isRepeat) {
        repeat.style.color = "white";
    } else {
        repeat.style.color = "#b8a9c9";
    }

});

likeBtn.addEventListener("click", function () {

    if (likedSongs.includes(currentSong)) {

        likedSongs = likedSongs.filter(function (index) {
            return index !== currentSong;
        });

        likeBtn.textContent = "♡";

    } else {

        likedSongs.push(currentSong);

        likeBtn.textContent = "♥";
    }

    // Save liked songs
    localStorage.setItem("likedSongs", JSON.stringify(likedSongs));

});

playlistAddBtn.addEventListener("click", function () {

    if (!playlistSongs.includes(currentSong)) {

        playlistSongs.push(currentSong);

        localStorage.setItem(
            "playlistSongs",
            JSON.stringify(playlistSongs)
        );

        playlistAddBtn.textContent = "✓";

        setTimeout(function () {
            playlistAddBtn.textContent = "＋";
        }, 1000);

    }

});

favoritesLink.addEventListener("click", function (event) {

    event.preventDefault();

    homeSection.style.display = "none";
    searchSection.style.display = "none";
    librarySection.style.display = "none";
    playlistSection.style.display = "none";

    favoritesSection.style.display = "";

    showFavorites();

});

playlistLink.addEventListener("click", function (event) {

    event.preventDefault();

    homeSection.style.display = "none";
    searchSection.style.display = "none";
    librarySection.style.display = "none";
    favoritesSection.style.display = "none";

    playlistSection.style.display = "";

    showPlaylist();

});

function showFavorites() {

    favoritesResults.innerHTML = "";

    likedSongs.forEach(function (songIndex) {

        const song = songs[songIndex];

        const card = document.createElement("div");

        card.classList.add("song-card");

        card.innerHTML = `
            <img src="${song.cover}">
            <h3>${song.title}</h3>
            <p>${song.artist}</p>
        `;

        card.addEventListener("click", function () {
            loadSong(songIndex);
            audio.play();
            fullscreenPlayer.classList.add("active");
        });

        favoritesResults.appendChild(card);

    });

}

audio.addEventListener("loadedmetadata", function () {

    progressBar.max = audio.duration;
    fullscreenProgressBar.max = audio.duration;

    duration.textContent = formatTime(audio.duration);
    fullscreenDuration.textContent = formatTime(audio.duration);

});

audio.addEventListener("timeupdate", function () {

    progressBar.value = audio.currentTime;
    fullscreenProgressBar.value=audio.currentTime;

    currentTime.textContent = formatTime(audio.currentTime);
     fullscreenCurrentTime.textContent = formatTime(audio.currentTime);

});


function formatTime(time) {

    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);

    return minutes + ":" + (seconds < 10 ? "0" : "") + seconds;
}

progressBar.addEventListener("input", function () {

    audio.currentTime = progressBar.value;

});

fullscreenProgressBar.addEventListener("input", function () {
    audio.currentTime = fullscreenProgressBar.value;
});

audio.addEventListener("ended", function () {
    
    // Repeat ON
    if (isRepeat) {

        audio.currentTime = 0;
        audio.play();

        return;
    }

    // Shuffle On
    if (isShuffle) {

        let randomSong;

        do {
            randomSong = Math.floor(Math.random() * songs.length);
        } while (randomSong === currentSong);

        currentSong = randomSong;

    } else {

        // Normal next song
        currentSong++;

        if (currentSong >= songs.length) {
            currentSong = 0;
        }
    }

    loadSong(currentSong);
    audio.play();

});


fullscreenPlay.addEventListener("click", function () {

    if (audio.paused) {
        audio.play();

        playButton.innerHTML = "⏸";
        fullscreenPlay.innerHTML = "⏸";

    } else {
        audio.pause();

        playButton.innerHTML = "▶";
        fullscreenPlay.innerHTML = "▶";
    }

});

closePlayer.addEventListener("click", function () {

    fullscreenPlayer.classList.remove("active");

});

fullscreenNext.addEventListener("click", function () {

    if (isShuffle) {

        let randomSong;

        do {
            randomSong = Math.floor(Math.random() * songs.length);
        } while (randomSong === currentSong);

        currentSong = randomSong;

    } else {

        currentSong++;

        if (currentSong >= songs.length) {
            currentSong = 0;
        }
    }

    loadSong(currentSong);
    audio.play();
});

fullscreenlike.addEventListener("click", function () {

    if (likedSongs.includes(currentSong)) {

        likedSongs = likedSongs.filter(function (index) {
            return index !== currentSong;
        });

    } else {

        likedSongs.push(currentSong);

    }

    localStorage.setItem("likedSongs", JSON.stringify(likedSongs));

    updateLikeButtons();

});

fullscreenPrevious.addEventListener("click", function () {

    currentSong--;

    if (currentSong < 0) {
        currentSong = songs.length - 1;
    }

    loadSong(currentSong);

    audio.play();

    playButton.innerHTML = "⏸";
    fullscreenPlay.innerHTML = "⏸";

    fullscreenCover.src = songs[currentSong].cover;
    fullscreenTitle.textContent = songs[currentSong].title;
    fullscreenArtist.textContent = songs[currentSong].artist;

});

audio.addEventListener("play", function () {
    playButton.innerHTML = "⏸";
    fullscreenPlay.innerHTML = "⏸";
});

audio.addEventListener("pause", function () {
    playButton.innerHTML = "▶";
    fullscreenPlay.innerHTML = "▶";
});

shuffle.addEventListener("click", function () {
    isShuffle = !isShuffle;

    if (isShuffle) {
        shuffle.style.color = "white";
    } else {
        shuffle.style.color = "#b8a9c9";
    }
});

homeLink.addEventListener("click", function (event) {
    event.preventDefault();

    homeSection.style.display = "";
    searchSection.style.display = "none";
});

searchLink.addEventListener("click", function (event) {
    event.preventDefault();

    homeSection.style.display = "none";
    searchSection.style.display = "";
});

libraryLink.addEventListener("click", function (event) {
    event.preventDefault();

    homeSection.style.display = "none";
    searchSection.style.display = "none";
    librarySection.style.display = "";
});

playlistCard.addEventListener("click", function () {

    homeSection.style.display = "none";
    searchSection.style.display = "none";
    librarySection.style.display = "none";
    favoritesSection.style.display = "none";

    playlistSection.style.display = "";

    showPlaylist();

});

favoritesCard.addEventListener("click", function () {

    homeSection.style.display = "none";
    searchSection.style.display = "none";
    librarySection.style.display = "none";

    favoritesSection.style.display = "";

    showFavorites();

});

function showPlaylist() {

    playlistResults.innerHTML = "";

    playlistSongs.forEach(function (songIndex) {

        const song = songs[songIndex];

        const card = document.createElement("div");

        card.classList.add("song-card");

        card.innerHTML = `
            <img src="${song.cover}">
            <h3>${song.title}</h3>
            <p>${song.artist}</p>
            <button class="remove-playlist-btn">Remove</button>
        `;

        // Play song when card is clicked
        card.addEventListener("click", function (event) {

            // Don't play the song if Remove button was clicked
            if (event.target.classList.contains("remove-playlist-btn")) {
                return;
            }

            loadSong(songIndex);
            audio.play();
            fullscreenPlayer.classList.add("active");

        });

        // Remove button
        const removeBtn = card.querySelector(".remove-playlist-btn");

        removeBtn.addEventListener("click", function () {

            playlistSongs = playlistSongs.filter(function (index) {
                return index !== songIndex;
            });

            localStorage.setItem(
                "playlistSongs",
                JSON.stringify(playlistSongs)
            );

            showPlaylist();

        });

        playlistResults.appendChild(card);

    });

}