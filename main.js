const table = document.querySelector("table");
let selecteditrow=null;

const adddata = () => {
const inputs = document.querySelector("input")
const name=inputs.value
if(name==""){
    alert("full the name")
    return
}

if (selecteditrow) {
        // UPDATE EXISTING ROW
        selecteditrow.querySelector("td").innerText = name;
        selecteditrow = null;
        inputs.value = "";
    } 
else
    {
    table.innerHTML +=`
<tr>
    <td>${name}</td>
    <td><button onclick="editrow(this)">edit</button></td>
    <td><button onclick="deleterow(this)">delete</button></td>
</tr>`;
   inputs.value = "";
  }
}
// delect function
const deleterow =(btn) => {
    btn.parentElement.parentElement.remove()

}
// edit function

     const editrow =(btn) =>{
        selecteditrow = btn.parentElement.parentElement
        const cells = selecteditrow.querySelector("td")

        document.querySelector("input").value = cells.innerText;

            
    } 
