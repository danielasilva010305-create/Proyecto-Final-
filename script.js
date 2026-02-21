function cargarImagen() {
  fetch("https://picsum.photos/600")
    .then(response => {
      document.getElementById("imagen").src = response.url;
    })
    .catch(error => {
      console.log("Error:", error);
    });
}

cargarImagen();