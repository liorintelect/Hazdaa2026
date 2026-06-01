
myApp.controller('homeController', function ($scope, $interval, $stateParams, $rootScope, $state, localize, $filter, $ionicPopup, userService, $timeout) {
    $scope.message = "";
    $scope.data = null;
    $scope.formSent = false;
    $scope.loading = false;
    $scope.formInProcess = true;


    $rootScope.showMenu = true;

    $scope.B1 = true;
    $scope.changeOdot = false;
    $scope.changeContact = false;
    $scope.changePositions = false;
    $scope.changeVideo = false;
    $scope.changeExternalLink = false;



    $scope.isModalVisible = false;
    $scope.isChecked = false;  // Track the checkbox state
    $scope.isChecked2 = false;  // Track the checkbox state



$scope.triggerFileInput = function () {
    document.getElementById('hiddenFileInput').click();
};

$scope.handleFileSelect = function (files) {
    
    if (!files || !files.length) return;

    const file = files[0];
    const reader = new FileReader();

    reader.onload = function (e) {
        $scope.$apply(function () {
            // שמירת הקובץ כ־Base64 בטופס
            $scope.myForm.Logo = e.target.result;
        });
    };

    reader.readAsDataURL(file); // כאן נעשית ההמרה ל־Base64
};


    // Close modal and return focus to the trigger button
    $scope.closeModal = function () {
        if ($scope.isChecked && $scope.isChecked2) {  // Ensure checkbox is checked before closing
            $scope.isModalVisible = false;

            // // Focus the button that opened the modal
            // $timeout(function() {
            //     document.getElementById('openModalBtn').focus();
            // }, 0);

            // // Re-enable background interactions (optional)
            // document.body.removeAttribute('aria-hidden');
        }
    };



    $scope.myForm = {
        FirstName: '',
        LastName: '',
        Email: '',
        ConfirmEmail: '',
        Phone: '',
        Phone2:'',
        Num1: null,
        Num2: null,
        B1: true, // privacy policy
        PersonalId: null,
        txt1: '',  // שם בית ספר
        txt2: '', // עיר נוסד חינוך
        txt3: '', // תאריך לידה
        EventDate: 7,
        B2: false, // accessability discount
        Logo: null,
        Category: null,
        File:null

    }
    $rootScope.showMenu = true;
    $scope.isChecked = false;

    $scope.fruits = ['Apple', 'Banana', 'Orange', 'Mango'];
    $scope.dates = ['08-01-2025']

    // <option value="-1" >-- בחרי תאריך --</option>
    //             <option value="7" >יום שלישי ה-7/1/24 ז' בטבת תשפ״ה</option>
    //             <option value="8">יום רביעי ה-8/1/24 ח' בטבת תשפ״ה</option>

    // Initialize the selected fruit model
    $scope.selectedFruit = '';


    $scope.getFromNewDB = function () {
        userService.getFromNewDB().then(
            function (data) {
                $scope.formSent = true;
                $scope.loading = false;
                $scope.formInProcess = false;
                $scope.data=data;


            },
            function (data) {
                $scope.loading = true;
                $scope.formInProcess = true;
                alert(data.ErrorMessage)
            });

    }

    $scope.sendForm = function (eventID) {


        $scope.loading = true;

        $scope.myFrm = {
            FirstName: $scope.myForm.FirstName,
            LastName: $scope.myForm.LastName,
            Email: $scope.myForm.Email,
            Phone: $scope.myForm.Phone,
            Phone2:$scope.myForm.Phone2,
            Txt1: $scope.myForm.txt1,
            Txt2: $scope.myForm.txt2,
            Txt3: $scope.myForm.txt3,
            PersonalId: $scope.myForm.PersonalId,
            B1: $scope.B1, // privacy policy
            EventID: eventID,
            EventName: null,
            EventDetails: null,
            EventDescription: null,
            Num1: $scope.myForm.Num1,
            Num2: $scope.myForm.Num2,


        }

        if (eventID == 1) {  // girls
            // $scope.myFrm.EventDate = "2024-09-08"
            $scope.myFrm.ToSendSMSOrEmail = true
            $scope.myFrm.EventName = "רישום בנות"
            $scope.myFrm.SMSTemplateID = 33 // from the system SMS Template 
            $scope.myFrm.ProjectID = 2

        }
        if (eventID == 2) { // schools
            debugger
            $scope.myFrm.SMSTemplateID = 33 // from the system SMS Template 
            $scope.myFrm.EventDate = $scope.myForm.EventDate
            $scope.myFrm.EventName = "רישום בתי ספר"
            $scope.myFrm.ToSendSMSOrEmail = true
            $scope.myFrm.ProjectID = 2
            $scope.myFrm.B1 = null
            $scope.myFrm.Limit = 3200


        }
        if (eventID == 3) { // assosiation


            $scope.myFrm = {};

            $scope.myFrm.ProjectID = 2
            $scope.myFrm.EventID = eventID
            $scope.myFrm.EventName = "רישום מציגים"
            $scope.myFrm.EventDetails = $scope.myForm.EventDetails
            $scope.myFrm.Logo = $scope.myForm.Logo          ///// TOADD
            $scope.myFrm.FirstName = $scope.myForm.FirstName
            $scope.myFrm.Phone = $scope.myForm.Phone

            $scope.myFrm.Category = $scope.myForm.Category   ///// TOADD

            $scope.myFrm.EventDescription = $scope.myForm.EventDescription
            $scope.myFrm.LastName = $scope.myForm.LastName

            $scope.myFrm.Email = $scope.myForm.Email
            $scope.myFrm.Num1 = $scope.myForm.Num1


            $scope.myFrm.txt1 = $scope.myForm.txt1

            $scope.myFrm.txt2 = $scope.myForm.txt2

            $scope.myFrm.txt3 = $scope.myForm.txt3

            $scope.myFrm.SMSTemplateID = 33
            $scope.myFrm.ToSendSMSOrEmail = true

        }


         if (eventID == 1006) { // Discount Asakim

            $scope.myFrm.ProjectID = 3
            // $scope.myFrm.SMSTemplateID = 32
            $scope.myFrm.ToSendSMSOrEmail = false
            $scope.myFrm.EventDate = "2025-06-10"
            $scope.myFrm.B1 = null
            $scope.myFrm.B2 = $scope.myForm.B2 // accessability discount

        }


        
         if (eventID == 1606) { // Discount Glilon

            $scope.myFrm.ProjectID = 3
            $scope.myFrm.ToSendSMSOrEmail = false
            $scope.myFrm.EventDate = "2025-06-16"
            $scope.myFrm.B1 = null
            $scope.myFrm.B2 = $scope.myForm.B2 // accessability discount
            $scope.myFrm.EventName = "עסקים צפון"
        }


        
        
        if (eventID == 1506) { // Migzar

           
            $scope.myFrm = {};
            $scope.myFrm.ProjectID = 4
            $scope.myFrm.ToSendSMSOrEmail = false
            $scope.myFrm.EventDate = "2025-06-15"
            $scope.myFrm.EventID = 1706
            $scope.myFrm.EventDescription=$scope.myForm.EventDescription
            $scope.myFrm.EventName = "מציגים מגזר הערבי והדרוזי"
            $scope.myFrm.EventDetails = $scope.myForm.EventDetails
            $scope.myFrm.Logo = $scope.myForm.Logo          ///// TOADD
            $scope.myFrm.FirstName = $scope.myForm.FirstName
            $scope.myFrm.Phone = $scope.myForm.Phone
            $scope.myFrm.Category = $scope.myForm.Category   ///// TOADD

            $scope.myFrm.EventDescription = $scope.myForm.EventDescription
            $scope.myFrm.LastName = $scope.myForm.LastName
            $scope.myFrm.Phone2 = $scope.myForm.Phone2

            $scope.myFrm.Email = $scope.myForm.Email
            $scope.myFrm.Num1 = $scope.myForm.Num1


            $scope.myFrm.txt1 = $scope.myForm.txt1

            $scope.myFrm.txt2 = $scope.myForm.txt2

            $scope.myFrm.txt3 = $scope.myForm.txt3

        }


        if (eventID == 1706) { // Special

           
            $scope.myFrm = {};
            $scope.myFrm.ProjectID = 4
            $scope.myFrm.ToSendSMSOrEmail = false
            $scope.myFrm.EventDate = "2025-06-17"
            $scope.myFrm.EventID = 1706
            $scope.myFrm.EventDescription=$scope.myForm.EventDescription
            $scope.myFrm.EventName = "מציגים אוכלוסיות מיוחדות"
            $scope.myFrm.EventDetails = $scope.myForm.EventDetails
            $scope.myFrm.Logo = $scope.myForm.Logo          ///// TOADD
            $scope.myFrm.FirstName = $scope.myForm.FirstName
            $scope.myFrm.Phone = $scope.myForm.Phone
            $scope.myFrm.Category = $scope.myForm.Category   ///// TOADD

            $scope.myFrm.EventDescription = $scope.myForm.EventDescription
            $scope.myFrm.LastName = $scope.myForm.LastName
            $scope.myFrm.Phone2 = $scope.myForm.Phone2

            $scope.myFrm.Email = $scope.myForm.Email
            $scope.myFrm.Num1 = $scope.myForm.Num1


            $scope.myFrm.txt1 = $scope.myForm.txt1

            $scope.myFrm.txt2 = $scope.myForm.txt2

            $scope.myFrm.txt3 = $scope.myForm.txt3

        }


         if (eventID == 1111) { // main event 15.06.25

           
            $scope.myFrm = {};
            $scope.myFrm.ProjectID = 4
            $scope.myFrm.ToSendSMSOrEmail = true
            $scope.myFrm.SMSTemplateID = 33
            $scope.myFrm.ToSendQRCode = true
            $scope.myFrm.EventDate = "2025-06-15"
            $scope.myFrm.EventID = eventID
            $scope.myFrm.EventName = "טקס הוקרה מרכזי"

          
            $scope.myFrm.FirstName = $scope.myForm.FirstName
            $scope.myFrm.PersonalId = $scope.myForm.PersonalId
            $scope.myFrm.Phone = $scope.myForm.Phone
            $scope.myFrm.Category = $scope.myForm.Category   
            if ($scope.myForm.Category !='מוזמן השירות הלאומי')
            {
                $scope.myFrm.LastName = $scope.myForm.LastName
            }
            $scope.myFrm.Email = $scope.myForm.Email
            $scope.myFrm.Num1 = $scope.myForm.Num1

        }

        if (eventID == 1806 ) { // rakazot event 18.06.25

           
            $scope.myFrm = {};
            $scope.myFrm.ProjectID = 4
            $scope.myFrm.ToSendSMSOrEmail = true
            $scope.myFrm.SMSTemplateID = 36
            $scope.myFrm.ToSendQRCode = true
            $scope.myFrm.EventDate = "2025-06-18"
            $scope.myFrm.EventID = eventID
            $scope.myFrm.EventName = "ארוע רכזות"

          
            $scope.myFrm.FirstName = $scope.myForm.FirstName
            $scope.myFrm.PersonalId = $scope.myForm.PersonalId
            $scope.myFrm.Phone = $scope.myForm.Phone
            $scope.myFrm.Category = $scope.myForm.Category   
            if ($scope.myForm.Category !='מוזמן השירות הלאומי')
            {
                $scope.myFrm.LastName = $scope.myForm.LastName
            }
            $scope.myFrm.Email = $scope.myForm.Email
            $scope.myFrm.Num1 = $scope.myForm.Num1
            $scope.myFrm.txt1 = $scope.myForm.txt1

        }

         if (eventID == 15066 ) { // migzar 15.06

           
            $scope.myFrm = {};
            $scope.myFrm.ProjectID = 4
            $scope.myFrm.ToSendSMSOrEmail = true
            $scope.myFrm.SMSTemplateID = 35
            $scope.myFrm.ToSendQRCode = true
            $scope.myFrm.EventDate = "2025-06-15"
            $scope.myFrm.EventID = eventID
            $scope.myFrm.EventName = "ארוע מגזר הערבי דרוזי"

          
            $scope.myFrm.FirstName = $scope.myForm.FirstName
            $scope.myFrm.PersonalId = $scope.myForm.PersonalId
            $scope.myFrm.Phone = $scope.myForm.Phone
            $scope.myFrm.Category = $scope.myForm.Category   
            if ($scope.myForm.Category !='מוזמן השירות הלאומי')
            {
                $scope.myFrm.LastName = $scope.myForm.LastName
            }
            $scope.myFrm.Email = $scope.myForm.Email
            $scope.myFrm.Num1 = $scope.myForm.Num1
            $scope.myFrm.txt1 = $scope.myForm.txt1

        }

         if (eventID == 1206 ) { // haredim 15.06

           
            $scope.myFrm = {};
            $scope.myFrm.ProjectID = 4
            $scope.myFrm.ToSendSMSOrEmail = false
            // $scope.myFrm.SMSTemplateID = 33
            $scope.myFrm.ToSendQRCode = true
            $scope.myFrm.EventDate = "2025-06-12"
            $scope.myFrm.EventID = eventID
            $scope.myFrm.EventName = "ארוע מגזר החרדי"

          
            $scope.myFrm.FirstName = $scope.myForm.FirstName
            $scope.myFrm.PersonalId = $scope.myForm.PersonalId
            $scope.myFrm.Phone = $scope.myForm.Phone
            $scope.myFrm.Category = $scope.myForm.Category   
            if ($scope.myForm.Category !='מוזמן השירות הלאומי')
            {
                $scope.myFrm.LastName = $scope.myForm.LastName
            }
            $scope.myFrm.Email = $scope.myForm.Email
            $scope.myFrm.Num1 = $scope.myForm.Num1
            $scope.myFrm.txt1 = $scope.myForm.txt1

        }

        if (eventID == 17066 ) { // special 15.06

           
            $scope.myFrm = {};
            $scope.myFrm.ProjectID = 4
            $scope.myFrm.ToSendSMSOrEmail = false
              $scope.myFrm.ToSendSMSOrEmail = true
            $scope.myFrm.SMSTemplateID = 34
            $scope.myFrm.EventDate = "2025-06-17"
            $scope.myFrm.EventID = eventID
            $scope.myFrm.EventName = "אכלוסיות מיוחדות"

          
            $scope.myFrm.FirstName = $scope.myForm.FirstName
            $scope.myFrm.PersonalId = $scope.myForm.PersonalId
            $scope.myFrm.Phone = $scope.myForm.Phone
            $scope.myFrm.Category = $scope.myForm.Category   
            if ($scope.myForm.Category !='מוזמן השירות הלאומי')
            {
                $scope.myFrm.LastName = $scope.myForm.LastName
            }
            $scope.myFrm.Email = $scope.myForm.Email
            $scope.myFrm.Num1 = $scope.myForm.Num1
            $scope.myFrm.txt1 = $scope.myForm.txt1

        }



        userService.sendForm($scope.myFrm).then(
            function (data) {
                $scope.formSent = true;
                $scope.loading = false;
                $scope.formInProcess = false;


            },
            function (data) {
                $scope.loading = true;
                $scope.formInProcess = true;
                alert('קובץ גדול מידי, אנא רפרש את בדף ונסה שנית')
            });

    };



    $scope.search = function (eventID) {

        $scope.loading = true;

        $scope.myFrm = {
            FirstName: $scope.myForm.FirstName,
            LastName: $scope.myForm.LastName,
            Email: $scope.myForm.Email,
            Phone: $scope.myForm.Phone,
            Txt1: $scope.myForm.txt1,
            Txt2: $scope.myForm.txt2,
            Txt3: $scope.myForm.txt3,
            PersonalId: $scope.myForm.PersonalId,
            B1: $scope.myForm.B1, // accessability
            ProjectID: eventID,
            EventID: eventID,
        }


        userService.search($scope.myFrm).then(
            function (data) {
                $scope.formSent = true;
                $scope.loading = false;
                $scope.formInProcess = false;
                $scope.results = data.Results.txt1;

            },
            function (data) {
                $scope.loading = true;
                $scope.formInProcess = true;
                alert(data)
            });

    };


    $scope.sendForm2 = function (eventID) {

        debugger;

        $scope.loading = true;

        $scope.myFrm = {
            FirstName: $scope.myForm.FirstName,
            LastName: $scope.myForm.LastName,
            Email: $scope.myForm.Email,
            Phone: $scope.myForm.Phone,
            Txt1: $scope.myForm.txt1,
            Txt2: $scope.myForm.txt2,
            Txt3: $scope.myForm.txt3,
            PersonalId: $scope.myForm.PersonalId,
            B1: $scope.myForm.B1, // accessability
            ProjectID: 7777,
            EventID: 7777,
        }


        userService.sendForm2($scope.myFrm).then(
            function (data) {
                $scope.formSent = true;
                $scope.loading = false;
                $scope.formInProcess = false;


            },
            function (data) {
                $scope.loading = true;
                $scope.formInProcess = true;
                alert(data)
            });

    };

})
