async function getContinentData() {
    const response = await fetch('https://first-node-api-n4vc.onrender.com/api');
    const data = await response.json()
    const container = await document.getElementById('container')
   
    container.innerHTML = data.map(item => `<div class="card">
                                            <p>${item.name}</p>
                                            </div>`)
                                            .join("")
}


getContinentData()
