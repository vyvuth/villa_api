const Row = document.querySelector('.row')
let arr = []

async function FetchAPI(){
    try{
        const res = await fetch('http://localhost:3000/villaHouse')
        const data = await res.json()
        console.log(data);

        arr = data;
        Row.innerHTML = '';

        arr.forEach((e)=>{
            Row.innerHTML += `
            <div class=" col-lg-4">
            <div class=" card h-100">
                <img src="${e.name}" alt="villa" class=" card-img-top w-100 h-100 object-fit-cover overflow-hidden">
                <h5>${e.price}</h5>
                <p>${e.description}</p>
                <button class=" btn btn-primary">Buy</button>
            </div>
        </div>`
        })

    }catch(error){
        console.error('data not found', error)
    }
}
FetchAPI()