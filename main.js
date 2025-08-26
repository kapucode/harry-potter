"use strict";
// Seleção
const booksDiv = document.querySelector('#books');
const housesDiv = document.querySelector('#houses');
const personsDiv = document.querySelector('#persons');
const spellsDiv = document.querySelector('#spells');
// Função GET
async function get(url) {
  const res = await axios.get(url);
  return res.data;
}
async function renderBooks() {
  try {
      const dataBooks = await get('https://potterapi-fedeperin.vercel.app/pt/books');
    for (let i = 0; i < dataBooks.length; i++) {
        const book = dataBooks[i]
        // Criação de elementos
        const createdDiv = document.createElement('div');
        createdDiv.classList.add('book', 'div-info');
        const h3 = document.createElement('h3');
        h3.textContent = book.title;
        const pReleased = document.createElement('p');
        pReleased.classList.add('info');
        pReleased.innerHTML = `Lançado em: <strong>${book.releaseDate}</strong>`;
        const pPages = document.createElement('p');
        pPages.classList.add('info');
        pPages.innerHTML = `Páginas: <strong>${book.pages}</strong>`;
        const pDesc = document.createElement('p');
        pDesc.classList.add('info');
        pDesc.textContent = `Descrição: ${book.description}`;
        createdDiv.append(h3, pReleased, pPages, pDesc);
        booksDiv.appendChild(createdDiv);
    }
  } catch(error) {
    console.error(error);
  }
}

async function renderHouses() {
  try {
    const dataHouses = await get('https://potterapi-fedeperin.vercel.app/pt/houses')
    
    for (let i = 0; i < dataHouses.length; i++) {
      const house = dataHouses[i]
      const houseEmoji = house.emoji
      // Criação de elementos
      const createdDiv = document.createElement('div')
      createdDiv.classList.add('house')
      createdDiv.classList.add('div-info')
      
      const h3 = document.createElement('h3')
      h3.textContent = `${houseEmoji} ${house.house} ${houseEmoji}`
      
      const pAuthor = document.createElement('p')
      pAuthor.classList.add('info')
      pAuthor.innerHTML = `Autor: <strong>${house.founder}</strong>`
      
      const pAnimal = document.createElement('p')
      pAnimal.classList.add('info')
      pAnimal.innerHTML = `Animal: <strong>${house.animal}</strong>`
      
      // Adicionar elementos em createdDiv
      createdDiv.appendChild(h3)
      createdDiv.appendChild(pAuthor)
      createdDiv.appendChild(pAnimal)
      
      // Adicionar createdDiv no elemento pai houses
      housesDiv.appendChild(createdDiv)
    }
  } catch(error) {
    console.error(error);
  }
}

async function renderPersons() {
  try {
    const dataPersons = await get('https://potterapi-fedeperin.vercel.app/pt/characters')
    
    for (let i = 0; i < dataPersons.length; i++) {
      const person = dataPersons[i]
      // Criação de elementos
      const createdDiv = document.createElement('div')
      createdDiv.classList.add('person')
      createdDiv.classList.add('div-info')
      
      const h3 = document.createElement('h3')
      h3.textContent = `${person.fullName}`
      
      const pHouse = document.createElement('p')
      pHouse.classList.add('info')
      pHouse.innerHTML = `Casa: <strong>${person.hogwartsHouse}</strong>`
      
      const pBirthdate = document.createElement('p')
      pBirthdate.classList.add('info')
      pBirthdate.innerHTML = `Data de aniversário: <strong>${person.birthdate}</strong>`
      
      const pInterpreted = document.createElement('p')
      pInterpreted.classList.add('info')
      pInterpreted.innerHTML = `Interpretado por: <strong>${person.interpretedBy}</strong>`
      
      // Adicionar elementos ao createdDiv
      createdDiv.appendChild(h3)
      createdDiv.appendChild(pHouse)
      createdDiv.appendChild(pBirthdate)
      createdDiv.appendChild(pInterpreted)
      
      // Adicionar createdDiv ao elemento pai persons
      personsDiv.appendChild(createdDiv)
    }
  } catch (error) {
    console.error(error)
  }
}

async function renderSpells() {
  try {
    const dataSpells = await get('https://potterapi-fedeperin.vercel.app/pt/spells')
    for (let i = 0; i < dataSpells.length; i++) {
      const spell = dataSpells[i]
      // Criação de elementos
      const createdDiv = document.createElement('div')
      createdDiv.classList.add('spell')
      createdDiv.classList.add('div-info')
      if (spell.spell === 'Avada Kedavra' || spell.spell === 'Crucio' || spell.spell === 'Imperio') {
        createdDiv.classList.add('unforgivable')
      }
      
      const h3 = document.createElement('h3')
      h3.textContent = spell.spell
      
      const pUse = document.createElement('p')
      pUse.classList.add('info')
      pUse.textContent = spell.use
      
      // Adicionar elementos ao createdDiv
      createdDiv.appendChild(h3)
      createdDiv.appendChild(pUse)
      
      // Adicionar createdDiv ao elemento pai spells
      spellsDiv.appendChild(createdDiv)
    }
  } catch (error) {
    console.error(error)
  }
}

// Executa
renderBooks();
renderHouses()
renderPersons()
renderSpells()