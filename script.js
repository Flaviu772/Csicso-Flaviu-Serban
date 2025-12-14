let imagini = ["cpu.png", "memorie.png", "disk.png"];
let index = 0;
let interval;

function pornesteSlideShow() {
    let container = document.getElementById("imagini");
    container.innerHTML = "<img id='slide' src='" + imagini[0] + "'>";

    interval = setInterval(function () {
        index = (index + 1) % imagini.length;
        document.getElementById("slide").src = imagini[index];
    }, 3000);
}
