class ApiResponse{

    constructor(statusCode ,data, message = "success"){
        this.statusCode=statusCode
        this.data=data
        this.message=message
        this.success=statusCode < 400


    }
}



/*
STATUS CODE INFO


INFO RESPONSES (100-199)
SUCCESFUL RESPONSES(200-299)
REDIRECTION(300-399)
CLIENT ERROR (400-499)
SERVER ERROR MESSAGES(500-599)




*/