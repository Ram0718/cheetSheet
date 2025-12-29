let url = "https://cheet-sheets.vercel.app/java";

let options = {
  method: "GET"
};

let mainDiv = document.getElementById("main1");

function checks(detail) {
  let div = document.createElement("div");
  div.className = "card";
  mainDiv.appendChild(div);

  let h2 = document.createElement("h2");
  h2.textContent = detail.category;
  div.appendChild(h2);

  let h5 = document.createElement("h5");
  h5.textContent = detail.description;
  div.appendChild(h5);

  let pre = document.createElement("pre");
  pre.textContent = detail.code;
  div.appendChild(pre);

  let h6 = document.createElement("h6");
  h6.textContent = "Output: " + detail.output;
  div.appendChild(h6);

  let p = document.createElement("p");
  p.textContent = detail.explanation;
  div.appendChild(p);

  // Notes Section
  let textarea = document.createElement("textarea");
  textarea.rows = 4;
  textarea.cols = 50;
  textarea.placeholder = "Add your notes here...";
  div.appendChild(textarea);

  // Buttons
  let btnContainer = document.createElement("div");
  btnContainer.className = "action-buttons";

  let saveBtn = document.createElement("button");
  saveBtn.textContent = "Save";

  let deleteBtn = document.createElement("button");
  deleteBtn.textContent = "Del";

  btnContainer.appendChild(saveBtn);
  btnContainer.appendChild(deleteBtn);
  div.appendChild(btnContainer);

  saveBtn.onclick = function() {
    if (textarea.value === "") {
      alert("Please enter some notes to save.");
    } else {
      localStorage.setItem(detail.category, textarea.value);
      alert("Notes saved!");
    }
  };

  textarea.value = localStorage.getItem(detail.category) || "";

  deleteBtn.onclick = function() {
    localStorage.removeItem(detail.category);
    textarea.value = "";
    alert("Notes deleted!");
  };
}

// Display
function displayJavaData(data) {
  mainDiv.innerHTML = "";
  data.forEach(item => checks(item));
}

let arrJava = [];

fetch(url, options)
  .then(response => response.json())
  .then(data => {
    arrJava = data; // ⭐ Important fix
    displayJavaData(arrJava);
  })
  .catch(error => {
    console.log(error);
   
  });



  function searchingjava(){
   let searchInput = document.getElementById("java").value.toLowerCase();
      if(!searchInput){
        displayJavaData(arrJava);
        return;
      } 
      let filteredData = arrJava.filter(item=>
        item.category.toLowerCase().includes(searchInput)
      );
      displayJavaData (filteredData); 
   }


let urlPython = "https://cheet-sheets.vercel.app/python";
let optionsPython = { method: "GET" };
let mainDivPython = document.getElementById("Python");

function checksPython(detail) {
  let div = document.createElement("div");
  div.className = "card";

  let h2 = document.createElement("h2");
  h2.textContent = detail.category;

  let h5 = document.createElement("h5");
  h5.textContent = detail.description;

  let pre = document.createElement("pre");
  pre.textContent = detail.code;

  let h6 = document.createElement("h6");
  h6.textContent = "Output: " + detail.output;

  let p = document.createElement("p");
  p.textContent = detail.explanation;

  // Notes Section
  let textarea = document.createElement("textarea");
  textarea.rows = 4;
  textarea.cols = 50;
  textarea.placeholder = "Add your notes here...";
  textarea.value = localStorage.getItem(detail.category) || "";

  // Buttons
  let btnContainer = document.createElement("div");
  btnContainer.className = "action-buttons";

  let saveBtn = document.createElement("button");
  saveBtn.textContent = "Save";

  let deleteBtn = document.createElement("button");
  deleteBtn.textContent = "Del";

  saveBtn.onclick = () => {
    if (textarea.value === "") return alert("Please enter some notes to save.");
    localStorage.setItem(detail.category, textarea.value);
    alert("Notes saved!");
  };

  deleteBtn.onclick = () => {
    localStorage.removeItem(detail.category);
    textarea.value = "";
    alert("Notes deleted!");
  };

  // Add elements to card
  btnContainer.appendChild(saveBtn);
  btnContainer.appendChild(deleteBtn);

  [h2, h5, pre, h6, p, textarea, btnContainer].forEach(el => div.appendChild(el));
  mainDivPython.appendChild(div);
}

// Display
function displayPythonData(data) {
  mainDivPython.innerHTML = "";
  data.forEach(checksPython);
}

let arrPython = [];

// Fetch API data
fetch(urlPython, optionsPython)
  .then(res => res.json())
  .then(data => {
    arrPython = data;       
    displayPythonData(arrPython);
  })
  .catch(err => {
    console.log(err);
   
  });

// Search
function searchingPython() {
  let searchInput = document.getElementById("searchPython").value.toLowerCase();
  let filteredData = searchInput
    ? arrPython.filter(item => item.category.toLowerCase().includes(searchInput))
    : arrPython;

  displayPythonData(filteredData);
}

    
  

 let urlCSharp = "https://cheet-sheets.vercel.app/csharp";
let optionsCSharp = {
  method: "GET"
};

let cSharp = document.getElementById("c#");
function checksCSharp (detail)  {
  let div = document.createElement("div");
  div.className = "card";
  cSharp.appendChild(div);

  let h2 = document.createElement("h2");
  h2.textContent = detail.category;
  div.appendChild(h2);

  let h5 = document.createElement("h5");
  h5.textContent = detail.description;
  div.appendChild(h5);

  let pre = document.createElement("pre");
  pre.textContent = detail.code;
  div.appendChild(pre);

  let h6 = document.createElement("h6");
  h6.textContent = "Output: " + detail.output;
  div.appendChild(h6);

  let p = document.createElement("p");
  p.textContent = detail.explanation;
  div.appendChild(p);
    // ⭐ Textarea
  let textarea = document.createElement("textarea");
  textarea.rows = 4;
  textarea.cols = 50;
  textarea.placeholder = "Add your notes here...";
  div.appendChild(textarea);

  // ⭐ Button container (keeps buttons inline & right side)
  let btnContainer = document.createElement("div");
  btnContainer.className = "action-buttons";

  let saveBtn = document.createElement("button");
  saveBtn.textContent = "Save";


  let deleteBtn = document.createElement("button");
  deleteBtn.textContent = "Del";

  btnContainer.appendChild(saveBtn);
  
  btnContainer.appendChild(deleteBtn);

  div.appendChild(btnContainer);

// add container to card
div.appendChild(btnContainer);
saveBtn.onclick = function() {
    if(textarea.value===""){
     alert("Please enter some notes to save.");
    }
else{
      localStorage.setItem(detail.category, textarea.value);
      alert("Notes saved!");
    } 
}
   textarea.value = localStorage.getItem(detail.category) || "";
deleteBtn.onclick = function() {
    localStorage.removeItem(detail.category);
    textarea.value = "";
    alert("Notes deleted!");    

}
};
function displayCSharpData(data) {
  cSharp.innerHTML = '';
  data.forEach(item => checksCSharp(item));
 }
let arrCSharp=[];
fetch(urlCSharp, optionsCSharp)
  .then((response) => response.json())
  .then((data) => {
    data.forEach(item =>{
      arrCSharp=data; 
      displayCSharpData(arrCSharp);
    } );
    
  })  
  .catch((error) => { 
    console.log(error);
  });
    function searchingCSharp(){
    let searchInput = document.getElementById("searchCSharp").value.toLowerCase();
        if(!searchInput){
          displayCSharpData(arrCSharp);
          return;
        }
        let filteredData = arrCSharp.filter(item=>
          item.category.toLowerCase().includes(searchInput)
        );
        displayCSharpData (filteredData);
     }
   let urlC = "https://cheet-sheets.vercel.app/c";
let optionsC = {
  method: "GET"
};

  let clanguage = document.getElementById("c");
function checksC (detail) {
  let div = document.createElement("div");
  div.className = "card";
  clanguage.appendChild(div);
  let h2 = document.createElement("h2");
  h2.textContent = detail.category;
  div.appendChild(h2);

  let h5 = document.createElement("h5");
  h5.textContent = detail.description;
  div.appendChild(h5);

  let pre = document.createElement("pre");
  pre.textContent = detail.code;
  div.appendChild(pre);

  let h6 = document.createElement("h6");
  h6.textContent = "Output: " + detail.output;
  div.appendChild(h6);

  let p = document.createElement("p");
  p.textContent = detail.explanation;
  div.appendChild(p);
    // ⭐ Textarea
  let textarea = document.createElement("textarea");
  textarea.rows = 4;
  textarea.cols = 50;
  textarea.placeholder = "Add your notes here...";
  div.appendChild(textarea);

  // ⭐ Button container (keeps buttons inline & right side)
  let btnContainer = document.createElement("div");
  btnContainer.className = "action-buttons";

  let saveBtn = document.createElement("button");
  saveBtn.textContent = "Save";


  let deleteBtn = document.createElement("button");
  deleteBtn.textContent = "Del";

  btnContainer.appendChild(saveBtn);
  
  btnContainer.appendChild(deleteBtn);

  div.appendChild(btnContainer);

// add container to card
div.appendChild(btnContainer);
saveBtn.onclick = function() {
    if(textarea.value===""){
     alert("Please enter some notes to save.");
    }
else{
      localStorage.setItem(detail.category, textarea.value);
      alert("Notes saved!");
    } 
}
   textarea.value = localStorage.getItem(detail.category) || "";
deleteBtn.onclick = function() {
    localStorage.removeItem(detail.category);
    textarea.value = "";
    alert("Notes deleted!");    

}
};
function displayCData(data) {
  clanguage.innerHTML = '';
  data.forEach(item => checksC(item));
 }
 let arrC=[];

fetch(urlC, optionsC)
  .then((response) => response.json())
  .then((data) => {
    data.forEach(item => {
      arrC=data;
      displayCData(arrC);
    } );  
  
    
    
  })
  .catch((error) => { 
    console.log(error);
  });
    function searchingC(){
    let searchInput = document.getElementById("searchC").value.toLowerCase();
        if(!searchInput){
          displayCData(arrC);
          return;
        }
        let filteredData = arrC.filter(item=>
          item.category.toLowerCase().includes(searchInput)
        );
        displayCData (filteredData);
     }

   let urlCpluse = "https://cheet-sheets.vercel.app/cpp";
let optionsCpluse = {
  method: "GET"
};

let cpluse = document.getElementById("cp");
function checksCp (detail) {
  let div = document.createElement("div");
  div.className = "card";
  cpluse.appendChild(div);
  let h2 = document.createElement("h2");
  h2.textContent = detail.category;
  div.appendChild(h2);

  let h5 = document.createElement("h5");
  h5.textContent = detail.description;
  div.appendChild(h5);

  let pre = document.createElement("pre");
  pre.textContent = detail.code;
  div.appendChild(pre);

  let h6 = document.createElement("h6");
  h6.textContent = "Output: " + detail.output;
  div.appendChild(h6);

  // ⭐ Textarea
  let textarea = document.createElement("textarea");
  textarea.rows = 4;
  textarea.cols = 50;
  textarea.placeholder = "Add your notes here...";
  div.appendChild(textarea);

  // ⭐ Button container (keeps buttons inline & right side)
  let btnContainer = document.createElement("div");
  btnContainer.className = "action-buttons";

  let saveBtn = document.createElement("button");
  saveBtn.textContent = "Save";


  let deleteBtn = document.createElement("button");
  deleteBtn.textContent = "Del";

  btnContainer.appendChild(saveBtn);
  
  btnContainer.appendChild(deleteBtn);

  div.appendChild(btnContainer);

// add container to card
div.appendChild(btnContainer);
saveBtn.onclick = function() {
    if(textarea.value===""){
     alert("Please enter some notes to save.");
    }
else{
      localStorage.setItem(detail.category, textarea.value);
      alert("Notes saved!");
    } 
}
   textarea.value = localStorage.getItem(detail.category) || "";
deleteBtn.onclick = function() {
    localStorage.removeItem(detail.category);
    textarea.value = "";
    alert("Notes deleted!");    

}
};

   
function displayCpData(data) {
  cpluse.innerHTML = '';
  data.forEach(item => checksCp(item));
 }
let arrCpluse=[];
fetch(urlCpluse, optionsCpluse)
  .then((response) => response.json())
  .then((data) => {
    data.forEach(item =>{
      arrCpluse=data;
      displayCpData(arrCpluse);
    } );
    
  })
  .catch((error) => { 
    console.log(error);
  });
    function searchingCpluse(){
    let searchInput = document.getElementById("searchCpluse").value.toLowerCase();  
        if(!searchInput){
          displayCpData(arrCpluse);
          return;
        } 
        let filteredData = arrCpluse.filter(item=>
          item.category.toLowerCase().includes(searchInput)
        );
        displayCpData (filteredData);
     }

 let urlsql = "https://cheet-sheets.vercel.app/sql";
let optionsSql = {
  method: "GET"
};

let sql = document.getElementById("sql1");
function checksSql (detail)  {
  let div = document.createElement("div");
  div.className = "card";
  sql.appendChild(div);
  let h2 = document.createElement("h2");
  h2.textContent = detail.category;
  div.appendChild(h2);

  let h5 = document.createElement("h5");
  h5.textContent = detail.description;
  div.appendChild(h5);

  let pre = document.createElement("pre");
  pre.textContent = detail.code;
  div.appendChild(pre);

  let h6 = document.createElement("h6");
  h6.textContent = "Output: " + detail.output;
  div.appendChild(h6);

  let p = document.createElement("p");
  p.textContent = detail.explanation;
  div.appendChild(p);
    // ⭐ Textarea
  let textarea = document.createElement("textarea");
  textarea.rows = 4;
  textarea.cols = 50;
  textarea.placeholder = "Add your notes here...";
  div.appendChild(textarea);

  // ⭐ Button container (keeps buttons inline & right side)
  let btnContainer = document.createElement("div");
  btnContainer.className = "action-buttons";

  let saveBtn = document.createElement("button");
  saveBtn.textContent = "Save";


  let deleteBtn = document.createElement("button");
  deleteBtn.textContent = "Del";

  btnContainer.appendChild(saveBtn);
  
  btnContainer.appendChild(deleteBtn);

  div.appendChild(btnContainer);

// add container to card
div.appendChild(btnContainer);
saveBtn.onclick = function() {
    if(textarea.value===""){
     alert("Please enter some notes to save.");
    }
else{
      localStorage.setItem(detail.category, textarea.value);
      alert("Notes saved!");
    } 
}
   textarea.value = localStorage.getItem(detail.category) || "";
deleteBtn.onclick = function() {
    localStorage.removeItem(detail.category);
    textarea.value = "";
    alert("Notes deleted!");    

}
};

function displaySqlData(data) {
 sql.innerHTML = '';
 data.forEach(item => checksSql(item));
}
let arr=[];
fetch(urlsql, optionsSql)
  .then((response) => response.json())
  .then((data) => {
    data.forEach(item =>{
      arr=data;
      displaySqlData(arr);
      
    });
  })
  .catch((error) => { 
    console.log(error);
  });  
     
   function searching(){
   let searchInput = document.getElementById("searchSql").value.toLowerCase();
      if(!searchInput){
        displaySqlData(arr);
        return;
      }
      let filteredData = arr.filter(item=>
        item.category.toLowerCase().includes(searchInput)
      );
      displaySqlData (filteredData);
   }
 



   
