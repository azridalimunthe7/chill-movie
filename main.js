//Ambil semua elemen dengan class "movie-row" img
const movieImagesRow = document.querySelectorAll(".movie-row img");

movieImagesRow.forEach((img) => {
  const wrapper = document.createElement("div");
  wrapper.classList.add("movie-card");

  img.parentNode.insertBefore(wrapper, img);
  wrapper.appendChild(img);

  //Buat Overlay
  const overlay = document.createElement("div");
  overlay.classList.add("movie-overlay");
  overlay.innerHTML = `<span>▶</span>`;

  wrapper.appendChild(overlay);
});
