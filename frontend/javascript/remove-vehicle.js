document.getElementById("ano").textContent = new Date().getFullYear();

const plateVehicle = document.getElementById("plate-search");
const btCancel = document.getElementById("btn-cancel-remove");


const vehicleOff = document.querySelector("#vehicle form");
vehicleOff.addEventListener("submit", async(e)=>{
    e.preventDefault();

    const excludeVehicle = plateVehicle.value;

    try
    {
        const req = 
            await fetch(`http://localhost:3002/delet?listExcludedVehicle=${excludeVehicle}`,
                {method: "GET", headers:{"Content-Type":"application/json"}}
                    );

        const res = await req.json();

        if(req.ok){

            const vehicle = res;

            document.getElementById("txt-id").textContent = vehicle.id;
            document.getElementById("txt-plate").textContent = vehicle.plate;
            document.getElementById("txt-brand").textContent = vehicle.brand;
            document.getElementById("txt-model").textContent = vehicle.model;
            document.getElementById("txt-model-year").textContent = vehicle.year;
            document.getElementById("txt-vehicle-color").textContent = vehicle.color;
            
            document.getElementById("id-query").value = vehicle.id;

            document.getElementById("container-modal-vehicle").style.display = "flex";

        }else{
            alert("Veículo não encontrado. Verifique se a placa esta correta.");
        }
    }catch(err){
        alert("Servidor offline");
    }
});

const modalVehicle = document.querySelector("#container-modal-vehicle form");
modalVehicle.addEventListener("submit", async(e) => {
    e.preventDefault();

    const idVehicleDelete = document.getElementById("id-query").value;

    try
    {
        const deletVehiclePlate =
            await fetch(`http://localhost:3002/remove/${idVehicleDelete}`,
                {method: "DELETE", headers:{"Content-Type":"application/json"}}
                     );
        
        const res = await deletVehiclePlate.json();

        if(deletVehiclePlate.ok){
            alert("Veículo deletado com sucesso");
            window.location.reload();
        }else{
            alert(res.message || "Não foi possível deletar este veículo");
        }           
    }catch(err){
        alert("Servidor offline")
    }

});

btCancel.addEventListener("click", (e) => {
    e.preventDefault();

    document.getElementById("container-modal-vehicle").style.display = "none";
    document.getElementById("id-query").value = "";
    plateVehicle.value = "";
});

