document.getElementById("ano").textContent = new Date().getFullYear();

const formValue =
{
    "plate":"",
    "brand":"",
    "model":"",
    "model-year":"",
    "color-vehicle":"",
    "price-vehicle":""
}

document.getElementById("btn-add").addEventListener("click", async(e) => {
    e.preventDefault();

    Object.keys(formValue).forEach(keys => {
        const inputValue = document.getElementById(keys);

        if(inputValue){
            formValue[keys] = inputValue.value.trim();
        }
    });

    const emptyField = Object.values(formValue).some(fields => fields === "");

    if(emptyField){
        return alert("Por favor preencha todos os campos");
    }

    try
    {
        const request = 
            await fetch("http://localhost:3002/register", 
                {method: "POST", headers:{"Content-Type":"application/json"},
                    body:JSON.stringify(formValue)});

        const response = await request.json();

        if(request.ok){
           alert("Veículo cadastrado com sucesso");
           Object.keys(formValue).forEach(keys => {
                formValue[keys] = "";
           });
           window.location.reload();
        }else{
            alert("Não foi possível cadastrar o veículo. Esta placa já existe em nosso sistema");
        }
    }catch(err){
        alert("Servidor não encontrado")
    }

});