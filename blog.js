

const addbox=document.querySelector('.add-box');
const addblog=document.getElementById('add-blog')

function show(){
addbox.style.display='block'
}

const cancel=document.getElementById('cancel')
cancel.addEventListener('click',function(event){
    event.preventDefault()
    addbox.style.display='none'

})

const blogcontent=document.querySelector('.blog-content')
const add=document.getElementById('add')
const blogtitle=document.getElementById('blog-title')
const brief=document.getElementById('brief')
const image=document.getElementById('image')




const today = new Date().toLocaleDateString();

add.addEventListener("click",function(event){
    event.preventDefault()
  const file = image.files[0];  
    if (!file) {
        alert("Please select an image!");
        return;
    }

    const imgURL = URL.createObjectURL(file);

const div=document.createElement('div')
div.setAttribute("class",'blog-page')
div.innerHTML=` <img src="${imgURL}" >
                <h4>${blogtitle.value}</h4>     
                <p>${brief.value}</p> 
                <h3>${today}</h3>
                <div class="view"><a href="">Read More...</a></div>
                <button onclick="remove(event)">Delete</button>`
 blogcontent.append(div);
  addbox.style.display='none'

  document.getElementById('blog-title').value=''
  document.getElementById('brief').value=''
  document.getElementById('image').value=''


})



function remove(event){
    event.target.closest('.blog-page').remove();

}