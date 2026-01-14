$(document).ready(function () {
    $.getJSON("data.json", function (data) {
        for(let i=0; i<data.length; i++) 
        { 
        let tbody = document.getElementById("top-spots-data");
        let tr = document.createElement("tr");
        tbody.appendChild(tr);
        let td = document.createElement("td");
        let td1 = document.createElement("td");
        let td2 = document.createElement("td");
        let a = document.createElement("a");
        td.textContent = data[i].name;
        td1.textContent = data[i].description;
        a.href="https://www.google.com/maps?q=" + data[i].location[i] + "," + data[0].location[1];
        a.textContent = "Open Map";
        tr.appendChild(td);
        tr.appendChild(td1);
        tr.appendChild(td2);
        td2.appendChild(a);
        


        }
    })});// SERVED-FILE-CHECK
