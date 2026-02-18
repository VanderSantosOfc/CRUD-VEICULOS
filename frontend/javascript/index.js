document.getElementById("ano").textContent = new Date().getFullYear();

const routes =
{
    "add-car":"add-vehicle.html",
    "remove-car":"remove-vehicle.html",
    "query-car":"query-vehicle.html",
    "alter-car":"alter-vehicle.html"
}

Object.keys(routes).forEach(chave => {
    const elements = document.getElementById(chave);

    if(elements){
        elements.addEventListener("click", () =>{
            window.location.assign(routes[chave]);
        });  
    }
});
