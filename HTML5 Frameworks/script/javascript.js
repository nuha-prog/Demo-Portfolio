

//alert("custom javascript loaded");
function toggleMenu(){

    var elem = document.querySelector(".navigation");

    if(elem.classList.contains('closed')){
        elem.classList.remove('closed');
    }else{
        elem.classList.add('closed');
    }

}



        // JavaScript für die Validierung des Formulars
        document.querySelector('form').addEventListener('submit', function(event) {
            var inputs = document.querySelectorAll('.form-control, .form-select, form-check, form-switch, form-check-input');
            Array.prototype.forEach.call(inputs, function(input) {
                if (!input.checkValidity()) {
                    input.classList.add('is-invalid');
                } else {
                    input.classList.remove('is-invalid');
                }
            });
            event.preventDefault(); // Verhindert das Absenden des Formulars
        });

