const images = document.querySelectorAll("img");

images.forEach((img, index) => {
  img.src = `https://cataas.com/cat?${Date.now()}-${index}`;
  img.srcset = "";
  img.removeAttribute("srcset");
  img.style.objectFit = "cover";
});