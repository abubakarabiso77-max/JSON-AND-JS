function validatateForm()   {
    var x = document.form["Forms"]["fname"] .value;
    if (x =="") {
        alert("PLEASE INSERT YOUR NAME!!");
        return false

    }
    return true
}