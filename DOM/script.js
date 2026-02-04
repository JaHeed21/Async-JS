function validateForm() {

    const form = document.forms["myForm"];
    console.dir(form['fname']);
    const value = form['fname'].value;

    if(value === ''){
        alert('Field can not be empty..');
        return false;
    }

    
}