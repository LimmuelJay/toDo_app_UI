const addButton = document.querySelector("#addBtn")
const inputtedValue = document.querySelector("#to-do-input")
const unorderedList = document.querySelector(".unordered-list")

const removeToDo = () => {  
    const removeButton = document.querySelectorAll(".rmv-btn")

    removeButton.forEach((element) => {
        element.addEventListener('click', (e) => {
            console.log("Delete")
            fetch(`http://localhost:3000/DeleteToDo/${e.target.id}`, {
                method: 'DELETE',
                headers: {
                    'Content-Type': 'application/json'
                }
            });
            element.parentElement.remove()
        })
    })
}

const updateToDo = () => {
    const updateButton = document.querySelectorAll(".upd-btn")
    updateButton.forEach((element) => {
        element.addEventListener('click', (e) => {
            console.log("Update")
          
            const parent = element.parentElement
            const input = parent.children[2]
            const paragraph = parent.children[0]
            paragraph.textContent = `${input.value}`

            const toDoData = {
                toDo: input.value
            }
            
            fetch(`http://localhost:3000/UpdateToDo/${e.target.id}`, {
                method: 'PATCH',
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json'
                },
                body: JSON.stringify(toDoData)
            })
        })
    })
}

const getData = async () => {
    await fetch('http://localhost:3000/GetTodo')
    .then(res => res.json())
    .then((data) => {
        console.log("DATA_", data)
        data.map(item => {
            const list = document.createElement('li')
            const button = document.createElement('button')
            const paragraph = document.createElement('p')
            const input = document.createElement('input')
            const updateButton = document.createElement('button')

            button.classList.add("rmv-btn")
            input.classList.add('upd-input')
            updateButton.classList.add("upd-btn")
            updateButton.setAttribute('id', `${item._id}`)
            button.setAttribute('id', `${item._id}`)
            
            button.textContent = 'remove'
            updateButton.textContent = 'update'

            paragraph.textContent = `${item.toDo}.`
            unorderedList.appendChild(list)
            list.appendChild(paragraph)
            list.appendChild(button)
            list.appendChild(input)
            list.appendChild(updateButton)
        })
        
        removeToDo()
        updateToDo()
    });
}
getData()

addButton.addEventListener('click', async () => {
    console.log("CLICKED")

    const toDoData = {
        toDo: inputtedValue.value,
    }
    
    const list = document.createElement('li')
    const button = document.createElement('button')
    const paragraph = document.createElement('p')
    const input = document.createElement('input')

    button.classList.add('rmv-btn')
    input.classList.add('upd-input')
    const updateButton = document.createElement('button')
    updateButton.classList.add("upd-btn")

    button.textContent = 'remove'
    updateButton.textContent = 'update'

    paragraph.textContent = `${inputtedValue.value}.`
    unorderedList.appendChild(list)
    list.appendChild(paragraph)
    list.appendChild(button)
    list.appendChild(input)
    list.append(updateButton)

    button.addEventListener('click', () => {
        button.parentElement.remove()
    }) 

    updateToDo()
    updateButton.addEventListener('click', () => {
        paragraph.textContent = input.value
    })

    document.getElementById("to-do-input").value = "";

    await fetch('http://localhost:3000/PostTodo', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(toDoData)
    })
    .then(res => res.json())
    .then(data => {
        console.log(data)
        button.id = `${data._id}`
        updateButton.id = `${data._id}`
    });

    removeToDo()
});