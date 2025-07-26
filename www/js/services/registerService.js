
myApp.factory('registerService', function ($http, $q, loaderService) {


    var _sendForm = function (myFrm) {
        var deferred = $q.defer();

        _data.loading = true;
        loaderService.show();

        var register = {
            FirstName: myFrm.FirstName,
            Phone: myFrm.Phone,
            Email: myFrm.Email,
            EventName:"בצדעה לחיילים"
        }
       
        $http.post(globalParams.baseUrl + '/External/AddRegister', { r: register }).
            success(function (data, status, headers, config) {
              if (data && data.Success) {
                   
                    deferred.resolve(data);
                }
                else {
                   
                    deferred.reject(data);
                }
                _data.loading = false;
                loaderService.hide();

            }).
            error(function (data, status, headers, config) {
                deferred.reject(status);
                _data.loading = false;
                loaderService.hide();

            });
        return deferred.promise;
    };


    return {
        sendForm:_sendForm

    }

});
