// NOTE: You may use the sample user in the data/user.json file to test your code before your hit the API. 
// Write your code below.

$(document).ready(function() {

    let usersData = [];

    // Load JSON data
    $.getJSON("./data/user.json", function(response) {

        usersData = response.data;

        $.each(usersData, function(index, user) {

            let name = user.name;
           });
            
    $(document).ready(function() {
        $("profile-container").append(output);
        $("details");
        let id = $(this).attr("id");
        let user = usersData[id];

        $(".name").text(user.name.first + " " + user.name.last);
        $(".email").text(user.email);
        $(".address").text(user.address);
        $(".age").text(user.age);
    
        });
    });


});
