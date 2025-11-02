const openBtn = document.getElementById('open-list');
const list = document.getElementById('mobile-list')

openBtn.onclick = () => {
    if (list.style.display == 'block') {
        list.style.display = 'none';
    } else {
        list.style.display = 'block';
    }

}