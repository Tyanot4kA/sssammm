let taskss = document.querySelector('.tasks__actual');

function addtasks() {

    let name = document.querySelector('.tasks__add-name');
    let description = document.querySelector('.tasks__add-description');

    if (!name.value || !description.value) {
        alert('Заполните все поля!');
        return;
    }


    const item = document.createElement('div');
    item.classList.add('tasks__actual-wr');
    item.innerHTML = `
        <p class="tasks__actual-title">Название:${name.value}</p>
        <p class="tasks__actuall-description">Описание:${description.value}</p>
        <button class="tasks__actual-del">Удалить задание</button>
    `;
    const tasksdel = item.querySelector('.tasks__actual-del');
    tasksdel.addEventListener('click',()=>{
        item.remove();
    });

    taskss.appendChild(item);

    name.value = '';
    description.value = '';
    



}