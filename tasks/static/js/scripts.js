$(document).ready(function() {

    var baseUrl = 'http://localhost:8000/';
    var deleteBtn = $('.delete-btn');
    var searchBtn = $('#search-btn');
    var filter = $('#filter');

    $(deleteBtn).on('click', function(e) {
        e.preventDefault();

        var deLink = $(this).attr('href');
        var result = confirm('Quer deletaresta tarefa?');

        if(result){
            window.location.href = deLink;
        }
    });

    $(searchBtn).on('click', function(e){

        $('#search-form').submit();

    });


    $(filter).change(function(){
        var filter = $(this).val()
        window.location.href = baseUrl + '?filter=' +filter;
    });


});
