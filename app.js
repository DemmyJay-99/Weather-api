async function getTitleData() {
    const response = await fetch('http://localhost:8000/api');
    const data = await response.json()
    const container = document.getElementById('container')
   
    container.innerHTML = data.map(item => `<div class="card">
                                            <p>${item.name}</p>
                                            </div>`)
                                            .join("")
}


getTitleData()

// async function getModalData() {
//     const response = await fetch('http://localhost:8000/api');
//     const data = await response.json()
//     const container = document.getElementById('container')
// }