document.querySelector('.busca').addEventListener('submit', async (event)=>{
    event.preventDefault()

    let input = document.querySelector('#searchInput').value

    if(input !== ""){
        showWarning("Carregado...")
        
        let url = `https://api.openweathermap.org/data/2.5/weather?q=${ encodeURI(input) }&appid=0935b866930e3ed2519f0c26a2b591e8
        &untis=metrics=metrics&lang=pt_br`

        let result = await fetch(url)
        let json = await result.json

        console.log(json)
        
    }else{

    }
})

function showWarning(msg){
    document.querySelector('.aviso').innerHTML = msg
}