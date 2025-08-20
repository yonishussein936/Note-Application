const addBtn = document.querySelector('#add')

// read data from localStorage
const notes = JSON.parse(localStorage.getItem('notes'))
if (notes) {
    for (const note of notes) {
        addNewNote(note)
    }
}

addBtn.addEventListener('click', () => addNewNote(""))

function addNewNote(text = "") {
    const note = document.createElement('div')
    note.classList.add('note')
    note.innerHTML = `
        <div class="tools">
            <button class="edit"><i class="fa-solid fa-pen-to-square"></i></button>
            <button class="delete"><i class="fa-solid fa-trash"></i></button>
        </div>
        <div class="main ${text ? "" : "hidden"}"></div>
        <textarea class="${text ? "hidden" : ""}"></textarea>
    `

    const editBtn = note.querySelector('.edit'),
          deleteBtn = note.querySelector('.delete'),
          main = note.querySelector('.main'),
          textArea = note.querySelector('textarea')

    // display text
    textArea.value = text
    main.innerHTML = marked.parse(text)

    deleteBtn.addEventListener('click', () => {
        note.remove()
        updateLocalStorage()
    })

    editBtn.addEventListener('click', () => {
        main.classList.toggle('hidden')
        textArea.classList.toggle('hidden')
    })

    textArea.addEventListener('input', (event) => {
        const value = event.target.value
        main.innerHTML = marked.parse(value)
        updateLocalStorage()
    })

    // ✅ Append note to container
    document.querySelector('#notes').appendChild(note)
}

function updateLocalStorage() {
    const textAreas = document.querySelectorAll('textarea')
    const notes = []
    for (const textArea of textAreas) {
        notes.push(textArea.value)
    }
    localStorage.setItem('notes', JSON.stringify(notes))
}
