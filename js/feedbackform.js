$("#feedbackForm").submit(function(){
            let valid=true;
            $(".error").text("");
            $("input, textarea, select").each(function(){
                if($(this).val() == ""){
                    valid=false;
                }
            });

            if(!valid){
                $(".error").text("All Fields are Required");
                return false;
            }
        });
