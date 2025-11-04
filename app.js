const container = document.getElementById('container');
const modal = document.getElementById('modal');
const modalTitle = document.getElementById('modal-title');
const modalX = document.getElementById('modal-x');
const modalDescription = document.getElementById('modal-description');
const modalFun = document.getElementById('modal-fun');

async function getContinentData() {
    try {
        const response = await fetch('http://localhost:8000/api');
        const data = await response.json();

        data.forEach(item => {
            const card = document.createElement('div');
            card.classList.add('card');
            card.innerHTML = `<p>${item.name}</p>`;
            
            // Add click listener directly to this card
            card.addEventListener('click', () => {
                modalTitle.textContent = `${item.location}, ${item.country}`;
                modalDescription.textContent = `${item.details[1].description}`;
                modalFun.textContent = `${item.details[0].fun_fact}`
                modal.classList.remove('hidden');
                modal.classList.add('show');
            });

            container.appendChild(card);
        });

    } catch (error) {
        console.error(error);
    }
}

getContinentData();

modalX.addEventListener('click', () => modal.classList.remove('show'))
// window.addEventListener('click', () => modal.classList.remove('show'))
// window.onclick = (e) => {if(e.target === modal) {modal.classList.remove("show")}}