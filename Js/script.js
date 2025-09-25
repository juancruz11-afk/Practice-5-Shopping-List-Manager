document.addEventListener('DOMContentLoaded', ()=>{
    const bntAdd = document.getElementById('btnAdd');
    const inputItem = document.getElementById('txtItem');
    const list = document.getElementById('itemList');

    // array of items
    let items = [
        {name: 'Laptop', purchase: false},
        {name: 'Mouse', purchase: true},
        {name: 'Keyboard', purchase: false}
    ];

    function renderList(){
        list.innerHTML = '';

        items.forEach((item, index) => {
            let li = document.createElement('li');

            const span = document.createElement('span');
            span.textContent = item.name;

            const btnEdit = document.createElement('button');
            btnEdit.textContent = "Edit";
            // edit event the index
            btnEdit.addEventListener("click", () => {
                items.splice(index, 1, { name: prompt("Edit item:", item.name) || item.name, purchase: item.purchase });
                renderList();
            });
            li.appendChild(span);
            li.appendChild(btnEdit);
            list.appendChild(li);
            
            // button delete
            const btnDelete = document.createElement('button');
            btnDelete.textContent = "Delete";

            // delete event
            btnDelete.addEventListener("click", () => {
                items.splice(index, 1); // delete item
                renderList(); 
            });

            li.appendChild(span);
            li.appendChild(btnDelete);
            list.appendChild(li);


        });
    }

    // hook event add
    bntAdd.addEventListener("click", ()=>{
        let item = inputItem.value.trim();
        if(item === "") return;
        items.push({ name: item, purchase: false });
        inputItem.value = "";
        renderList();
    });

    renderList(); // initial render
});