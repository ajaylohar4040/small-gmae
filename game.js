// small game made by mee  

alert('tu ek jangle me fasss gaya h tere  pass sirf do raste h niklne ke liye (lerf & right )select kar');
    
let choose = prompt('enter your choice L & R :  ')
if(choose === 'R') {
    alert('your choice is R, tumare samne ek mug pada h kya tu usse lena chahega yes or no ')
    choose = prompt('eenter pick(yes) & not(no):  ')
    if (choose === 'yes') {
        alert('ye ek jadai mug tha tum jaggle se bahar nikal gaye ')
    }
    else if (choose === 'no') {
        alert('ooh sorry vo ek hii chance ka bahar nnikalne ka you die ')
    }
    else {
        alert('you  die ')
    }
}
else if (choose === 'L') {
        alert('you choose L tumre pass choice h do me se ek human ko choose karne ka ramesh or ajay:  ')
        choose = prompt('ramesh or ajay :   ');
        if (choose === 'ramesh') {
            alert('ramesh genius h or good guy bhi tum bahar nikal gye congrets ')
        }
        else if (choose === 'ajay') {
            alert('ajay ek bed guy h youu loose mar gaye aap ')
        }
        else {
            alert('choose ')
        }
}
else{
    alert('choose ')
}