// Gestor de notas - persistencia en localStorage
const storageKey = 'gestor-notas-v1'

let notes = []
let editingId = null

function loadNotes(){
  try{
    const raw = localStorage.getItem(storageKey)
    notes = raw ? JSON.parse(raw) : []
  }catch(e){
    console.error('No se pudo leer storage', e)
    notes = []
  }
}

function saveNotes(){
  localStorage.setItem(storageKey, JSON.stringify(notes))
}

function uid(){
  return Date.now().toString(36) + Math.random().toString(36).slice(2,8)
}

function createNote(title, body){
  return { id: uid(), title: title||'Nota sin título', body, song: '', created: Date.now(), updated: Date.now() }
}

document.addEventListener('DOMContentLoaded', ()=>{
  // DOM elements (acceder tras DOMContentLoaded para evitar errores si el script carga antes)
  const titleInput = document.getElementById('note-title')
  const songInput = document.getElementById('note-song')
  const bodyInput = document.getElementById('note-body')
  const saveBtn = document.getElementById('save-note')
  const clearBtn = document.getElementById('clear-form')
  const notesList = document.getElementById('notes')
  const template = document.getElementById('note-template')
  const searchInput = document.getElementById('search')
  const sortSelect = document.getElementById('sort')

  if(!titleInput || !bodyInput || !saveBtn || !notesList || !template){
    console.error('Elementos DOM esenciales faltan. Verifica que `index.html` contiene los ids correctos.')
    return
  }

  function renderNotes(){
    const q = (searchInput?.value || '').trim().toLowerCase()
    const sort = sortSelect?.value || 'newest'
    let filtered = notes.filter(n => (n.title||'').toLowerCase().includes(q) || (n.body||'').toLowerCase().includes(q))
    if(sort === 'newest') filtered.sort((a,b)=>b.updated - a.updated)
    else if(sort === 'oldest') filtered.sort((a,b)=>a.updated - b.updated)
    else if(sort === 'title') filtered.sort((a,b)=>a.title.localeCompare(b.title))

    notesList.innerHTML = ''
    if(filtered.length === 0){
      notesList.innerHTML = '<li class="note-item" style="text-align:center;color:var(--muted)">No hay notas</li>'
      return
    }

    for(const n of filtered){
      const el = template.content.cloneNode(true)
      const li = el.querySelector('.note-item')
      li.dataset.id = n.id
      li.querySelector('.note-title').textContent = n.title
      li.querySelector('.note-date').textContent = new Date(n.updated).toLocaleString()
  li.querySelector('.note-excerpt').textContent = n.body ? (n.body.length>120?n.body.slice(0,120)+'...':n.body) : ''
  const songEl = li.querySelector('.note-song')
  if(songEl) songEl.textContent = n.song ? '🎵 ' + n.song : ''
      li.querySelector('.btn.edit').addEventListener('click', ()=> startEdit(n.id))
      li.querySelector('.btn.delete').addEventListener('click', ()=> deleteNote(n.id))
      notesList.appendChild(li)
    }
  }

  function startEdit(id){
    const n = notes.find(x=>x.id===id)
    if(!n) return
    editingId = id
    titleInput.value = n.title
    songInput.value = n.song || ''
    bodyInput.value = n.body
    saveBtn.textContent = 'Actualizar'
  }

  function clearForm(){
    editingId = null
    titleInput.value = ''
    songInput.value = ''
    bodyInput.value = ''
    saveBtn.textContent = 'Guardar'
  }

  function deleteNote(id){
    if(!confirm('¿Eliminar nota?')) return
    notes = notes.filter(n=>n.id!==id)
    saveNotes()
    renderNotes()
  }

  saveBtn.addEventListener('click', ()=>{
    const title = titleInput.value.trim()
    const song = songInput.value.trim()
    const body = bodyInput.value.trim()
    if(!title && !body){
      alert('Escribe algo primero')
      return
    }
    if(editingId){
      const n = notes.find(x=>x.id===editingId)
      if(n){
        n.title = title || 'Nota sin título'
        n.body = body
        n.song = song
        n.updated = Date.now()
      }
    }else{
      const newNote = createNote(title, body)
      newNote.song = song
      notes.push(newNote)
    }
    saveNotes()
    clearForm()
    renderNotes()
  })

  clearBtn.addEventListener('click', clearForm)
  searchInput?.addEventListener('input', renderNotes)
  sortSelect?.addEventListener('change', renderNotes)

  // init
  loadNotes()
  console.info('Gestor de Notas inicializado. Notas cargadas:', notes.length)
  renderNotes()
})
