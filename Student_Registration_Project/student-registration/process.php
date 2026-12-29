<?php
// Function to clean user input (prevents XSS attacks)
function clean($data) {
    return htmlspecialchars(trim($data), ENT_QUOTES, 'UTF-8');
}

$errors = [];
$data = [];

// Process only if the form was submitted using POST
if ($_SERVER["REQUEST_METHOD"] == "POST") {

    $data["Full Name"]              = clean($_POST["fullname"] ?? "");
    $data["Date of Birth"]          = clean($_POST["dob"] ?? "");
    $data["Gender"]                 = clean($_POST["gender"] ?? "");
    $data["Email Address"]          = clean($_POST["email"] ?? "");
    $data["Mobile Number"]          = clean($_POST["mobile"] ?? "");
    $data["Address"]                = clean($_POST["address"] ?? "");
    $data["City"]                   = clean($_POST["city"] ?? "");
    $data["State"]                  = clean($_POST["state"] ?? "");
    $data["Pincode"]                = clean($_POST["pincode"] ?? "");
    $data["Course"]                 = clean($_POST["course"] ?? "");
    $data["Branch"]                 = clean($_POST["branch"] ?? "");
    $data["College Name"]           = clean($_POST["college"] ?? "");
    $data["Previous Qualification"] = clean($_POST["qualification"] ?? "");
    $data["Declaration"]            = isset($_POST["declaration"])
                                      ? "I confirm that the information provided is correct."
                                      : "";

    // Basic server-side check: no field should be empty
    foreach ($data as $label => $value) {
        if ($value === "") {
            $errors[] = $label . " is required.";
        }
    }

    // Server-side email check
    if (!filter_var($_POST["email"] ?? "", FILTER_VALIDATE_EMAIL)) {
        $errors[] = "Email address is not valid.";
    }

    // Format the date as dd-mm-yyyy for display
    if ($data["Date of Birth"] !== "") {
        $data["Date of Birth"] = date("d-m-Y", strtotime($data["Date of Birth"]));
    }
} else {
    // If the page is opened directly (not through the form)
    $errors[] = "No form data received. Please fill the registration form.";
}
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Registration Summary</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>

<div class="container">

    <?php if (empty($errors)) { ?>

        <h1>Registration Summary</h1>
        <div class="success">Registration Submitted Successfully!</div>

        <!-- Read-only table: no input fields -->
        <table>
            <?php foreach ($data as $label => $value) { ?>
                <tr>
                    <th><?php echo $label; ?></th>
                    <td><?php echo nl2br($value); ?></td>
                </tr>
            <?php } ?>
        </table>

    <?php } else { ?>

        <h1>Submission Error</h1>
        <div class="failure">
            <strong>Please correct the following:</strong>
            <ul>
                <?php foreach ($errors as $error) { ?>
                    <li><?php echo $error; ?></li>
                <?php } ?>
            </ul>
        </div>

    <?php } ?>

    <a href="index.html" class="btn">Back to Home</a>
</div>

</body>
</html>
