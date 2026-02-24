let students = document.querySelector('.students__actual');

function addstudents() {
    let name = document.querySelector('.students__add-name');
    let surname = document.querySelector('.students__add-surname');
    let number = document.querySelector('.students__add-number');

    if (!name.value || !surname.value || !number.value) {
        alert('Заполните все поля!');
        return;
    }

    const item = document.createElement('div');
    item.classList.add('students__actual-wr');
    item.innerHTML = `
        <p class="students__actual-name">Имя:${name.value}</p>
        <p class="students__actual-surname">Фамилия:${surname.value}</p>
        <p class="students__actual-number">Номер:${number.value}</p>
        <button class="students__actual-del">Удалить студента</button>

    `;
    let delbtn = item.querySelector('.students__actual-del');
    delbtn.addEventListener('click', function() {
        item.remove(); 
    });
    
    students.appendChild(item);

    name.value = '';
    surname.value = '';
    number.value = '';
    
    
}



//------------------на меню--------------------//
let tasks = document.querySelector('.tasks');
let student = document.querySelector('.students');

let active_btn_students = document.querySelector('.btn-students');
let active_btn_tasks = document.querySelector('.btn-tasks');

active_btn_students.addEventListener('click', function() {
    student.style.display = 'flex';
    tasks.style.display = 'none';
});

active_btn_tasks.addEventListener('click', function() {
    tasks.style.display = 'flex';
    student.style.display = 'none';
});