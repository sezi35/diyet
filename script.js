function openTab(tabName) {
    // 1. Tüm tab içeriklerini bul ve görünmez yap (active sınıfını sil)
    let contents = document.getElementsByClassName("tab-content");
    for (let i = 0; i < contents.length; i++) {
        contents[i].classList.remove("active");
    }

    // 2. Tüm butonların rengini normale döndür (active sınıfını sil)
    let buttons = document.getElementsByClassName("tab-button");
    for (let i = 0; i < buttons.length; i++) {
        buttons[i].classList.remove("active");
    }

    // 3. Sadece tıklanan sekmeyi görünür yap
    document.getElementById(tabName).classList.add("active");
    
    // 4. Sadece tıklanan butonun rengini koyu yeşil yap
    let activeButton = document.querySelector(`button[onclick="openTab('${tabName}')"]`);
    if(activeButton) {
        activeButton.classList.add("active");
    }
}