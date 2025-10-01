var Container = []
var proName = document.getElementById("proName")
var proPrice = document.getElementById("proPrice")
var proCategory = document.getElementById("proCategory")
var proDesc = document.getElementById("proDesc")
var btn = document.getElementById("btn")
var currIdx;
var proSearch = document.getElementById("proSearch")

proSearch.onkeyup = function () {
    search(proSearch.value)
}


if (localStorage.getItem("Container")) {
    Container = JSON.parse(localStorage.getItem("Container"))
    display()
}


function search(term) {
    var AllProducts = ``;

    for (let i = 0; i < Container.length; i++) {
        if (Container[i].name.toLowerCase().includes(term.toLowerCase())) {
            AllProducts +=
                `
        <tr>
            <td>${i + 1}</td>
            <td>${Container[i].name}</td> 
            <td>${Container[i].price}</td> 
            <td>${Container[i].category}</td> 
            <td>${Container[i].disc}</td>
            <td>
                <button class="btn delete" onclick="deletePro(${i})">delete</button>
                <button class="btn update" onclick="returnData(${i})">update</button>
            </td>
        </tr>
    `
        }

    }
    document.getElementById("tbody").innerHTML = AllProducts
}

btn.onclick = function () {
    var product = {
        name: proName.value,
        price: proPrice.value,
        category: proCategory.value,
        disc: proDesc.value,
    }

    if (btn.innerHTML == "Add Product" && valide()) {
        addPro(product)
    }
    else if (btn.innerHTML == "Update Product" && valide()) {
        updatePro(product)
    }
    else {
        alert("Please Enter Data")
    }
    display()
}

function addPro(product) {
    Container.push(product)
    localStorage.setItem("Container", JSON.stringify(Container))
    clear()
}

function returnData(idx) {
    proName.value = Container[idx].name
    proPrice.value = Container[idx].price
    proCategory.value = Container[idx].category
    proDesc.value = Container[idx].disc
    btn.innerHTML = "Update Product"
    currIdx = idx
}

function updatePro(product) {
    Container[currIdx].name = product.name
    Container[currIdx].price = product.price
    Container[currIdx].category = product.category
    Container[currIdx].disc = product.disc
    btn.innerHTML = "Add Product"
    localStorage.setItem("Container", JSON.stringify(Container))
    clear()
}

function clear() {
    proName.value = ""
    proPrice.value = ""
    proCategory.value = ""
    proDesc.value = ""
}

function valide() {
    if (proName.value != "" && proPrice.value != "" && proCategory.value != "" && proDesc.value != "") {
        return true
    }
    else {
        return false
    }
}

function display() {
    var AllProducts = ``;

    for (let i = 0; i < Container.length; i++) {
        AllProducts +=
            `
        <tr>
            <td>${i + 1}</td>
            <td>${Container[i].name}</td> 
            <td>${Container[i].price}</td> 
            <td>${Container[i].category}</td> 
            <td>${Container[i].disc}</td>
            <td>
                <button class="btn delete" onclick="deletePro(${i})">delete</button>
                <button class="btn update" onclick="returnData(${i})">update</button>
            </td>
        </tr>
    `
    }
    document.getElementById("tbody").innerHTML = AllProducts
}




function deletePro(idx) {
    Container.splice(idx, 1)
    localStorage.setItem("Container", JSON.stringify(Container))

    display()
}

