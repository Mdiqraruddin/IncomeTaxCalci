const form=document.querySelector("form");


form.addEventListener('submit',(e)=>{

    e.preventDefault();

    const income=document.getElementById("income");

    const amt=parseInt(income.value);

    const res=document.querySelector("h2");

    let total_tax=0;


    if(amt<=400000){
        total_tax+0;
    }

    else if(amt<=800000){
        total_tax=(amt-400000)*0.05;
    }


    else if(amt<=1200000){
        total_tax=(amt-800000)*0.1+20000;
    }

    else if(amt<=1600000){
        total_tax=(amt-1200000)*0.15+60000;
    }

    else if(amt<=2000000){
        total_tax=(amt-1600000)*0.2+1200000;

    }

    else if(amt<=2400000){
        total_tax=(amt-2000000)*0.25+200000;
    }

    else{
          total_tax=(amt-2400000)*0.3+300000;
    }


res.textContent=`TOTAL TAX:${total_tax}`;


e.reset();
    
})