document.getElementById("ano").textContent = new Date().getFullYear();

const plateSearch = document.getElementById("plate-search");
const formVehicleSearch = document.querySelector("#vehicle form");

const btnAlterVehicle = document.getElementById("btn-alter-vehicle");
const btnCancelAlter = document.getElementById("btn-cancel-alter");

const formSaveChange = document.querySelector("#form-alter-info form");
const changeInputBrand = document.getElementById("change-brand");
const changeInputModel = document.getElementById("change-model");
const changeInputModelYear = document.getElementById("change-model-year");
const changeInputColor = document.getElementById("color-vehicle");
const changeInputPrice = document.getElementById("price-vehicle");

const closeModal1 = document.getElementById("close-modal1");
const closeModal2 = document.getElementById("close-modal2"); 

closeModal1.addEventListener("click", () =>{
    document.getElementById("container-modal-vehicle").style.display = "none";
    window.location.reload();
});

closeModal2.addEventListener("click", ()=>{
    document.getElementById("modal-alter-vehicle").style.display = "none";
    window.location.reload();
});


formVehicleSearch.addEventListener("submit", async(e) =>{
    e.preventDefault();

    const plateVehicle = plateSearch.value;

    try
    {
        const require = 
            await fetch(`http://localhost:3002/alter?queryForChange=${plateVehicle}`,
                {method: "GET", headers:{"Content-Type":"application/json"}}
                    );

        const response = await require.json();

        if(require.ok){
            
            const infoVehicle = response;

            document.getElementById("txt-id").textContent = infoVehicle.id;
            document.getElementById("txt-plate").textContent = infoVehicle.plate;
            document.getElementById("txt-brand").textContent = infoVehicle.brand;
            document.getElementById("txt-model").textContent = infoVehicle.model;
            document.getElementById("txt-model-year").textContent = infoVehicle.year;
            document.getElementById("txt-vehicle-color").textContent = infoVehicle.color;
            document.getElementById("txt-vehicle-price").textContent = infoVehicle.price;

            document.getElementById("id-query").value = infoVehicle.id;
            document.getElementById("container-modal-vehicle").style.display = "flex";
        }else{
            alert("Veículo não encontrado. Verifique se a placa esta correta.")
        }
    }catch(err){
        alert("Servidor offline");
    }
});

btnAlterVehicle.addEventListener("click", (e)=>{
    e.preventDefault();

    document.getElementById("container-modal-vehicle").style.display = "none";
    document.getElementById("modal-alter-vehicle").style.display = "flex";
});

btnCancelAlter.addEventListener("click", (e)=>{
    e.preventDefault();

    document.getElementById("modal-alter-vehicle").style.display = "none";
    window.location.reload();
});


formSaveChange.addEventListener("submit", async(e)=>{
    e.preventDefault();

    const idVehicle = document.getElementById("id-query").value

    const vehicleAlter = 
    {
        changeBrand: changeInputBrand.value,
        changeModel: changeInputModel.value,
        changeYear: changeInputModelYear.value,
        changeColor: changeInputColor.value,
        changePrice: changeInputPrice.value
    }

    try
    {
        const requireChange = 
            await fetch(`http://localhost:3002/put/${idVehicle}`,
                {method:"PUT", headers:{"Content-Type":"application/json"},
                    body:JSON.stringify(vehicleAlter)});

        const responseChange = await requireChange.json();
        if(requireChange.ok){
            alert("Alterações realizada com sucesso.");

            const infoVehicle = responseChange;

            document.getElementById("txt-id").textContent = infoVehicle.id;
            document.getElementById("txt-plate").textContent = infoVehicle.plate;
            document.getElementById("txt-brand").textContent = infoVehicle.brand;
            document.getElementById("txt-model").textContent = infoVehicle.model;
            document.getElementById("txt-model-year").textContent = infoVehicle.year;
            document.getElementById("txt-vehicle-color").textContent = infoVehicle.color;
            document.getElementById("txt-vehicle-price").textContent = infoVehicle.price;

            document.getElementById("modal-alter-vehicle").style.display = "none";
            document.getElementById("container-modal-vehicle").style.display = "flex";

        }else{
            alert("Não foi possível realizar as alterações");
        }
    }catch(err){
        alert("Servidor offline");
    }

});


