let todoList = [
    { item:'buy milk',duedate: '4/10/2022'},
    {item: 'go to college',duedate: '4/10/2022'}
];
displayItems();


function addtodo(){
    let inputelement = document.querySelector('#todo-input');
    let dateelement = document.querySelector('#todo-date')
    let todoItem = inputelement.value;
    let tododate = inputelement.value;
    todoList.push({item: todoItem,duedate: tododate});
    inputelement.value = '';
    dateelement.value ='';
    displayItems();

}
function displayItems(){
    let containerelement = document.querySelector('.todo-container');

    let newhtml = '';
    
    
    for ( let i = 0; i<todoList.length;i++){
        let {item, duedate} = todoList[i];
        newhtml +=`
    
          <span>${item}</span>
          <span>${duedate}</span>
          <button class='btn-delete' onclick="todoList.splice(${i},1);displayItems();">Delete</button>
           
        `;
       
    }
    containerelement.innerHTML = newhtml;
}