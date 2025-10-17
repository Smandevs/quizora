document.querySelector('#add_file').addEventListener('click', function () {
    document.querySelector('#pop-up').style.display = 'block';
    document.querySelector('#add_file').style.transform = 'rotate(45deg)';
});
document.querySelector('#close_pop_up').addEventListener('click', function () {
    document.querySelector('#pop-up').style.display = 'none';
    document.querySelector('#add_file').style.transform = 'rotate(0deg)';
});