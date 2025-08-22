let task = document.querySelector('#taskInput');
let addBtn = document.querySelector('#addBtn');
let ul = document.querySelector('#taskList');

// Add new task
addBtn.addEventListener('click', () => {
  if(task.value.trim() === ''){
    alert('Please enter the text');
    return;
  }

  // Create list item
  let li = document.createElement('li');
  li.classList.add('li');
  li.textContent = task.value;  

  // Create delete button
  let delBtn = document.createElement('button');
  delBtn.textContent = 'Delete';
  delBtn.classList.add('delBtn');    
  delBtn.classList.add('deleteBtn'); 

  li.appendChild(delBtn);

  ul.appendChild(li);
  task.value = '';

  addToStorage();
});

ul.addEventListener('click', (event) => {
  if(event.target.classList.contains('delBtn')){
    event.target.parentElement.remove();
    addToStorage();
  }
});

function addToStorage(){
  localStorage.setItem('list1', ul.innerHTML);
}

function getFromStorage(){
  ul.innerHTML = localStorage.getItem('list2') || '';
}

getFromStorage();
