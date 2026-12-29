/* ============================================================
   PART 1: Plain JavaScript helper functions (validation rules)
   ============================================================ */

// Name: only letters and spaces, minimum 3 characters
function isValidName(name) {
    return /^[A-Za-z ]{3,}$/.test(name);
}

// Email: simple pattern check
function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

// Mobile: 10 digits, starting with 6, 7, 8 or 9 (Indian numbers)
function isValidMobile(mobile) {
    return /^[6-9][0-9]{9}$/.test(mobile);
}

// Pincode: exactly 6 digits, not starting with 0
function isValidPincode(pincode) {
    return /^[1-9][0-9]{5}$/.test(pincode);
}

// Date of birth: must not be in the future
function isValidDOB(dob) {
    var selected = new Date(dob);
    var today = new Date();
    return selected < today;
}

// Today's date in yyyy-mm-dd format (used for the date input's max value)
function getTodayDate() {
    return new Date().toISOString().split("T")[0];
}


/* ============================================================
   PART 2: jQuery - form interactions and validation
   ============================================================ */
$(document).ready(function () {

    // Do not allow future dates in the Date of Birth picker
    $("#dob").attr("max", getTodayDate());

    // Allow only digits in the mobile and pincode fields while typing
    $("#mobile, #pincode").on("keyup input", function () {
        $(this).val($(this).val().replace(/[^0-9]/g, ""));
    });

    // Live character counter for the address textarea
    $("#address").on("keyup input", function () {
        $("#charCount").text($(this).val().length);
    });

    // Remove the error message as soon as the user corrects a field
    $("input, select, textarea").on("input change", function () {
        var id = $(this).attr("id");
        var name = $(this).attr("name");
        $("#err-" + id).text("");
        $(this).removeClass("invalid");
        // for radio buttons the error id is based on the name
        if (name === "gender") {
            $("#err-gender").text("");
        }
    });

    // Handle form submission
    $("#registrationForm").on("submit", function (event) {

        var isValid = true;

        // Reset all old errors
        $(".error").text("");
        $("input, select, textarea").removeClass("invalid");

        // Helper function to show an error message
        function showError(fieldId, message) {
            $("#err-" + fieldId).text(message);
            $("#" + fieldId).addClass("invalid");
            isValid = false;
        }

        // 1. Full Name
        var fullname = $.trim($("#fullname").val());
        if (fullname === "") {
            showError("fullname", "Full name is required.");
        } else if (!isValidName(fullname)) {
            showError("fullname", "Enter a valid name (letters only, min 3 characters).");
        }

        // 2. Date of Birth
        var dob = $("#dob").val();
        if (dob === "") {
            showError("dob", "Date of birth is required.");
        } else if (!isValidDOB(dob)) {
            showError("dob", "Date of birth cannot be a future date.");
        }

        // 3. Gender
        if ($("input[name='gender']:checked").length === 0) {
            $("#err-gender").text("Please select your gender.");
            isValid = false;
        }

        // 4. Email
        var email = $.trim($("#email").val());
        if (email === "") {
            showError("email", "Email address is required.");
        } else if (!isValidEmail(email)) {
            showError("email", "Enter a valid email address.");
        }

        // 5. Mobile
        var mobile = $.trim($("#mobile").val());
        if (mobile === "") {
            showError("mobile", "Mobile number is required.");
        } else if (!isValidMobile(mobile)) {
            showError("mobile", "Enter a valid 10-digit mobile number.");
        }

        // 6. Address
        if ($.trim($("#address").val()) === "") {
            showError("address", "Address is required.");
        }

        // 7. City
        if ($.trim($("#city").val()) === "") {
            showError("city", "City is required.");
        }

        // 8. State
        if ($("#state").val() === "") {
            showError("state", "Please select a state.");
        }

        // 9. Pincode
        var pincode = $.trim($("#pincode").val());
        if (pincode === "") {
            showError("pincode", "Pincode is required.");
        } else if (!isValidPincode(pincode)) {
            showError("pincode", "Enter a valid 6-digit pincode.");
        }

        // 10. Course
        if ($("#course").val() === "") {
            showError("course", "Please select a course.");
        }

        // 11. Branch
        if ($("#branch").val() === "") {
            showError("branch", "Please select a branch.");
        }

        // 12. College Name
        if ($.trim($("#college").val()) === "") {
            showError("college", "College name is required.");
        }

        // 13. Previous Qualification
        if ($("#qualification").val() === "") {
            showError("qualification", "Please select previous qualification.");
        }

        // 14. Declaration
        if (!$("#declaration").is(":checked")) {
            $("#err-declaration").text("You must accept the declaration.");
            isValid = false;
        }

        // If any validation failed, stop the form from submitting
        if (!isValid) {
            event.preventDefault();

            // Scroll to the first error
            var firstError = $(".error:not(:empty)").first();
            $("html, body").animate({ scrollTop: firstError.offset().top - 100 }, 300);
        }
        // If valid, the form is submitted to process.php using POST
    });
});
