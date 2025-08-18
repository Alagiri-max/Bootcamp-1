const con=document.getElementById('bgimage');
const arrayvar=["./Assets/clark-tibbs-oqStl2L5oxI-unsplash.jpg",
    "./Assets/john-towner-JgOeRuGD_Y4-unsplash.jpg",
    "./Assets/piermanuele-sberni-m189JN5adtU-unsplash.jpg",
    "./Assets/Spiderman background.jpeg"
];
const img=document.getElementsByClassName('img')

let i=0;

let nextimg=()=>{
    img[i].classList.remove('active');
    i++;
    if(i==arrayvar.length)
    {
        i=0;
    }
    img[i].classList.add('active');
    
    con.style.backgroundImage=`url('${arrayvar[i]}')`;
}




let previmg=()=>{
    i--;
    if(i==-1)
    {
        i=arrayvar.length-1;
    }
    con.style.backgroundImage=`url('${arrayvar[i]}')`;
    }


let change=(a)=>{
    con.style.backgroundImage=`url('${arrayvar[a]}')`;
}

setInterval(() => {
    nextimg()
}, 2000);