document.getElementById("ano").textContent = new Date().getFullYear();

const modelBrandInput = document.getElementById("brand");
const tableBody = document.querySelector("#table-body tbody");
const radioByBrand = document.getElementById("radio-by-brand");
const allBrand = document.getElementById("check-all-brand");

allBrand.addEventListener("change", ()=>{
        if(allBrand.checked){
            modelBrandInput.value ="";
            modelBrandInput.disabled = true;
        }else{
            modelBrandInput.disabled = false;
            modelBrandInput.focus();
        }
});

document.getElementById("btn-query").addEventListener("click", async(e)=>{
    e.preventDefault();

    const vehicleBrandInput = allBrand.checked ? "" : modelBrandInput.value;

    try
    {
        const req =
            await fetch(`http://localhost:3002/query?modelBrand=${vehicleBrandInput}`, 
                {method:"GET", headers:{"Content-Type":"application/json"}
            });

        const res = await req.json();
        if(req.ok){
            tableBody.innerHTML = "";

            res.sort((a, b) => parseFloat(b.price) - parseFloat(a.price));

            res.forEach(vehicles => {
                const row = document.createElement("tr");

                row.innerHTML = `
                        <td>${vehicles.plate}</td>
                        <td>${vehicles.brand}</td>
                        <td>${vehicles.model}</td>
                        <td>${vehicles.year}</td>
                        <td>${vehicles.color}</td>
                        <td>${parseFloat(vehicles.price).toLocaleString("pt-BR", {style: "currency", currency: "BRL"})}</td>`;

                        tableBody.appendChild(row);
            });
        }else{
            alert(res.message || res.err || "Nenhum veículo encontrado")
        }
    }catch(err){
        alert("Erro na consulta: ", err)
    }
});