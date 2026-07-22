<?php

declare(strict_types=1);

/* =========================================================
   UNIVERSAL LOANS
   COMMON CONTACT + LOAN FORM MAIL HANDLER
========================================================= */

/*
 * Development:
 * display_errors = 1
 *
 * Production:
 * display_errors = 0
 */
error_reporting(E_ALL);
ini_set('display_errors', '0');

header('Content-Type: application/json; charset=UTF-8');

/* =========================================================
   RESPONSE
========================================================= */

function sendResponse(
    bool $success,
    string $message,
    int $statusCode = 200
): never {
    http_response_code($statusCode);

    echo json_encode(
        [
            'success' => $success,
            'message' => $message,
        ],
        JSON_UNESCAPED_UNICODE |
        JSON_UNESCAPED_SLASHES
    );

    exit;
}

/* =========================================================
   SANITIZATION
========================================================= */

function cleanValue(mixed $value): string
{
    if (!is_string($value)) {
        return '';
    }

    return trim(
        strip_tags($value)
    );
}

function cleanEmail(mixed $value): string
{
    $email = cleanValue($value);

    return str_replace(
        ["\r", "\n"],
        '',
        $email
    );
}

function cleanMobile(mixed $value): string
{
    return preg_replace(
        '/\D+/',
        '',
        cleanValue($value)
    ) ?? '';
}

function formatLabel(string $name): string
{
    $specialLabels = [
        'formType' => 'Form Type',
        'loanType' => 'Loan Type',
        'fullName' => 'Full Name',
        'firstName' => 'First Name',
        'lastName' => 'Last Name',
        'mobile' => 'Mobile Number',
        'email' => 'Email Address',
        'city' => 'City',
        'loanAmount' => 'Required Loan Amount',
        'loanPurpose' => 'Loan Purpose',
        'purpose' => 'Loan Purpose',
        'employmentType' => 'Employment Type',
        'monthlyIncome' => 'Monthly Income',
        'currentLender' => 'Current Lender',
        'outstandingAmount' => 'Outstanding Loan Amount',
        'currentEmi' => 'Current EMI',
        'remainingTenure' => 'Remaining Tenure',
        'topUpRequired' => 'Top-Up Required',
        'transferNote' => 'Additional Transfer Details',
        'businessName' => 'Business Name',
        'businessType' => 'Business Type',
        'businessVintage' => 'Business Vintage',
        'annualTurnover' => 'Annual Turnover',
        'propertyPurpose' => 'Property Purpose',
        'propertyType' => 'Property Type',
        'propertyOwnership' => 'Property Ownership',
        'propertyCity' => 'Property City',
        'propertyValue' => 'Estimated Property Value',
        'fundPurpose' => 'Purpose of Funds',
        'medicalSpecialisation' => 'Medical Specialisation',
        'practiceType' => 'Practice Type',
        'experienceYears' => 'Professional Experience',
        'message' => 'Message',
        'contactPermission' => 'Contact Permission',
        'contact_permission' => 'Contact Permission',
        'loan_type' => 'Loan Requirement',
        'first_name' => 'First Name',
        'last_name' => 'Last Name',
    ];

    if (isset($specialLabels[$name])) {
        return $specialLabels[$name];
    }

    $label = preg_replace(
        '/([a-z])([A-Z])/',
        '$1 $2',
        $name
    );

    $label = str_replace(
        ['_', '-'],
        ' ',
        $label ?? $name
    );

    return ucwords(
        trim($label)
    );
}

function isInternalField(string $name): bool
{
    return in_array(
        $name,
        [
            '_subject',
            '_captcha',
            '_template',
            'website',
        ],
        true
    );
}

/* =========================================================
   REQUEST METHOD
========================================================= */

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    sendResponse(
        false,
        'Invalid request method.',
        405
    );
}

/* =========================================================
   HONEYPOT SPAM PROTECTION
========================================================= */

$website = cleanValue(
    $_POST['website'] ?? ''
);

if ($website !== '') {
    /*
     * Bots usually fill hidden honeypot fields.
     * Return success without sending an email.
     */
    sendResponse(
        true,
        'Your enquiry was submitted successfully.'
    );
}

/* =========================================================
   DETECT FORM TYPE
========================================================= */

$formType = cleanValue(
    $_POST['formType'] ?? ''
);

if ($formType === '') {
    $formType = isset(
        $_POST['loanType']
    )
        ? 'loan'
        : 'contact';
}

$allowedFormTypes = [
    'loan',
    'contact',
];

if (
    !in_array(
        $formType,
        $allowedFormTypes,
        true
    )
) {
    sendResponse(
        false,
        'Invalid form type.',
        422
    );
}

/* =========================================================
   NORMALIZE COMMON VALUES
========================================================= */

$fullName = cleanValue(
    $_POST['fullName'] ?? ''
);

$firstName = cleanValue(
    $_POST['firstName']
        ?? $_POST['first_name']
        ?? ''
);

$lastName = cleanValue(
    $_POST['lastName']
        ?? $_POST['last_name']
        ?? ''
);

if (
    $fullName === '' &&
    (
        $firstName !== '' ||
        $lastName !== ''
    )
) {
    $fullName = trim(
        $firstName . ' ' . $lastName
    );
}

$mobile = cleanMobile(
    $_POST['mobile'] ?? ''
);

$email = cleanEmail(
    $_POST['email'] ?? ''
);

$loanType = cleanValue(
    $_POST['loanType']
        ?? $_POST['loan_type']
        ?? ''
);

$messageText = cleanValue(
    $_POST['message'] ?? ''
);

/* =========================================================
   COMMON VALIDATION
========================================================= */

if (
    mb_strlen($fullName) < 3 ||
    mb_strlen($fullName) > 100
) {
    sendResponse(
        false,
        'Please enter a valid full name.',
        422
    );
}

if (
    !preg_match(
        '/^[6-9]\d{9}$/',
        $mobile
    )
) {
    sendResponse(
        false,
        'Please enter a valid 10-digit Indian mobile number.',
        422
    );
}

if (
    $email === '' ||
    !filter_var(
        $email,
        FILTER_VALIDATE_EMAIL
    )
) {
    sendResponse(
        false,
        'Please enter a valid email address.',
        422
    );
}

/* =========================================================
   LOAN FORM VALIDATION
========================================================= */

$allowedLoanTypes = [
    'Personal Loan',
    'Personal Loans',

    'Personal Loan Balance Transfer',
    'Balance Transfer',

    'Business Loan',
    'Business Loans',

    'Home Loan',
    'Home Loans',

    'Mortgage Loan',
    'Mortgage Loans',

    'Doctor Loan',
    'Doctor Loans',
];

if ($formType === 'loan') {
    if (
        $loanType === '' ||
        !in_array(
            $loanType,
            $allowedLoanTypes,
            true
        )
    ) {
        sendResponse(
            false,
            'Invalid loan type.',
            422
        );
    }

    $requiredLoanAmountTypes = [
        'Personal Loan',
        'Personal Loans',
        'Business Loan',
        'Business Loans',
        'Home Loan',
        'Home Loans',
        'Mortgage Loan',
        'Mortgage Loans',
        'Doctor Loan',
        'Doctor Loans',
    ];

    if (
        in_array(
            $loanType,
            $requiredLoanAmountTypes,
            true
        )
    ) {
        $loanAmount = cleanValue(
            $_POST['loanAmount'] ?? ''
        );

        if (
            $loanAmount === '' ||
            !is_numeric($loanAmount) ||
            (float) $loanAmount <= 0
        ) {
            sendResponse(
                false,
                'Please enter a valid loan amount.',
                422
            );
        }
    }

    if (
        in_array(
            $loanType,
            [
                'Personal Loan',
                'Personal Loans',
            ],
            true
        )
    ) {
        $employmentType = cleanValue(
            $_POST['employmentType'] ?? ''
        );

        $monthlyIncome = cleanValue(
            $_POST['monthlyIncome'] ?? ''
        );

        if ($employmentType === '') {
            sendResponse(
                false,
                'Please select employment type.',
                422
            );
        }

        if (
            $monthlyIncome === '' ||
            !is_numeric($monthlyIncome) ||
            (float) $monthlyIncome <= 0
        ) {
            sendResponse(
                false,
                'Please enter a valid monthly income.',
                422
            );
        }
    }

    if (
        in_array(
            $loanType,
            [
                'Personal Loan Balance Transfer',
                'Balance Transfer',
            ],
            true
        )
    ) {
        $currentLender = cleanValue(
            $_POST['currentLender'] ?? ''
        );

        $outstandingAmount = cleanValue(
            $_POST['outstandingAmount'] ?? ''
        );

        $currentEmi = cleanValue(
            $_POST['currentEmi'] ?? ''
        );

        $remainingTenure = cleanValue(
            $_POST['remainingTenure'] ?? ''
        );

        if ($currentLender === '') {
            sendResponse(
                false,
                'Please enter your current lender.',
                422
            );
        }

        if (
            $outstandingAmount === '' ||
            !is_numeric($outstandingAmount) ||
            (float) $outstandingAmount <= 0
        ) {
            sendResponse(
                false,
                'Please enter a valid outstanding amount.',
                422
            );
        }

        if (
            $currentEmi === '' ||
            !is_numeric($currentEmi) ||
            (float) $currentEmi <= 0
        ) {
            sendResponse(
                false,
                'Please enter a valid current EMI.',
                422
            );
        }

        if (
            $remainingTenure === '' ||
            !is_numeric($remainingTenure) ||
            (float) $remainingTenure <= 0
        ) {
            sendResponse(
                false,
                'Please enter a valid remaining tenure.',
                422
            );
        }
    }

    if (
        in_array(
            $loanType,
            [
                'Business Loan',
                'Business Loans',
            ],
            true
        )
    ) {
        $businessName = cleanValue(
            $_POST['businessName'] ?? ''
        );

        $businessType = cleanValue(
            $_POST['businessType'] ?? ''
        );

        if ($businessName === '') {
            sendResponse(
                false,
                'Please enter your business name.',
                422
            );
        }

        if ($businessType === '') {
            sendResponse(
                false,
                'Please select your business type.',
                422
            );
        }
    }

    if (
        in_array(
            $loanType,
            [
                'Home Loan',
                'Home Loans',
            ],
            true
        )
    ) {
        $propertyPurpose = cleanValue(
            $_POST['propertyPurpose'] ?? ''
        );

        $propertyCity = cleanValue(
            $_POST['propertyCity'] ?? ''
        );

        if ($propertyPurpose === '') {
            sendResponse(
                false,
                'Please select the property purpose.',
                422
            );
        }

        if ($propertyCity === '') {
            sendResponse(
                false,
                'Please enter the property city.',
                422
            );
        }
    }

    if (
        in_array(
            $loanType,
            [
                'Mortgage Loan',
                'Mortgage Loans',
            ],
            true
        )
    ) {
        $propertyType = cleanValue(
            $_POST['propertyType'] ?? ''
        );

        $propertyOwnership = cleanValue(
            $_POST['propertyOwnership'] ?? ''
        );

        if ($propertyType === '') {
            sendResponse(
                false,
                'Please select the property type.',
                422
            );
        }

        if ($propertyOwnership === '') {
            sendResponse(
                false,
                'Please select the property ownership.',
                422
            );
        }
    }

    if (
        in_array(
            $loanType,
            [
                'Doctor Loan',
                'Doctor Loans',
            ],
            true
        )
    ) {
        $medicalSpecialisation = cleanValue(
            $_POST['medicalSpecialisation'] ?? ''
        );

        $practiceType = cleanValue(
            $_POST['practiceType'] ?? ''
        );

        if ($medicalSpecialisation === '') {
            sendResponse(
                false,
                'Please enter the medical specialisation.',
                422
            );
        }

        if ($practiceType === '') {
            sendResponse(
                false,
                'Please select the practice type.',
                422
            );
        }
    }
}

/* =========================================================
   CONTACT FORM VALIDATION
========================================================= */

if ($formType === 'contact') {
    if ($loanType === '') {
        sendResponse(
            false,
            'Please select your loan requirement.',
            422
        );
    }

    if (
        $messageText === '' ||
        mb_strlen($messageText) < 5
    ) {
        sendResponse(
            false,
            'Please enter your message.',
            422
        );
    }
}

/* =========================================================
   COLLECT ALL SUBMITTED FIELDS DYNAMICALLY
========================================================= */

$emailDetails = [];

foreach ($_POST as $name => $rawValue) {
    if (
        isInternalField(
            (string) $name
        )
    ) {
        continue;
    }

    if (is_array($rawValue)) {
        $value = implode(
            ', ',
            array_map(
                'cleanValue',
                $rawValue
            )
        );
    } else {
        $value = cleanValue(
            $rawValue
        );
    }

    if ($value === '') {
        continue;
    }

    /*
     * Replace separate first/last name with one Full Name row.
     */
    if (
        in_array(
            $name,
            [
                'firstName',
                'first_name',
                'lastName',
                'last_name',
            ],
            true
        )
    ) {
        continue;
    }

    $emailDetails[
        formatLabel((string) $name)
    ] = $value;
}

$emailDetails['Full Name'] = $fullName;
$emailDetails['Mobile Number'] = $mobile;
$emailDetails['Email Address'] = $email;

/*
 * Keep important common fields at the beginning.
 */
$orderedDetails = [
    'Form Type' => ucfirst($formType),
    'Full Name' => $fullName,
    'Mobile Number' => $mobile,
    'Email Address' => $email,
];

if ($loanType !== '') {
    $orderedDetails['Loan Type'] = $loanType;
}

foreach (
    $emailDetails as $label => $value
) {
    if (
        !isset(
            $orderedDetails[$label]
        )
    ) {
        $orderedDetails[$label] = $value;
    }
}

/* =========================================================
   HTML EMAIL BODY
========================================================= */

$heading = $formType === 'contact'
    ? 'New Contact Enquiry'
    : 'New Loan Application';

$tableRows = '';

foreach (
    $orderedDetails as $label => $value
) {
    $safeLabel = htmlspecialchars(
        $label,
        ENT_QUOTES,
        'UTF-8'
    );

    $safeValue = nl2br(
        htmlspecialchars(
            $value,
            ENT_QUOTES,
            'UTF-8'
        )
    );

    $tableRows .= '
        <tr>
            <td style="
                width: 34%;
                padding: 12px 14px;
                background: #f3f7fb;
                border: 1px solid #dfe7ef;
                color: #14345c;
                font-weight: 700;
                vertical-align: top;
            ">
                ' . $safeLabel . '
            </td>

            <td style="
                padding: 12px 14px;
                border: 1px solid #dfe7ef;
                color: #34495e;
                vertical-align: top;
            ">
                ' . $safeValue . '
            </td>
        </tr>
    ';
}

$submittedDate = date(
    'd-m-Y h:i A'
);

$mailMessage = '
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>' . htmlspecialchars(
        $heading,
        ENT_QUOTES,
        'UTF-8'
    ) . '</title>
</head>

<body style="
    margin: 0;
    padding: 24px;
    background: #f4f7fa;
    font-family: Arial, Helvetica, sans-serif;
">

    <div style="
        max-width: 760px;
        margin: 0 auto;
        background: #ffffff;
        border-radius: 12px;
        overflow: hidden;
        box-shadow: 0 8px 30px rgba(15, 50, 90, 0.10);
    ">

        <div style="
            padding: 24px 28px;
            background: linear-gradient(135deg, #073b75, #0879c9);
            color: #ffffff;
        ">
            <h1 style="
                margin: 0 0 8px;
                font-size: 24px;
            ">
                ' . htmlspecialchars(
                    $heading,
                    ENT_QUOTES,
                    'UTF-8'
                ) . '
            </h1>

            <p style="
                margin: 0;
                color: rgba(255,255,255,0.85);
            ">
                Universal Loans Website
            </p>
        </div>

        <div style="padding: 28px;">

            <table style="
                width: 100%;
                border-collapse: collapse;
                font-size: 14px;
            ">
                ' . $tableRows . '
            </table>

            <p style="
                margin: 22px 0 0;
                color: #64748b;
                font-size: 13px;
            ">
                Submitted on:
                <strong>' . $submittedDate . '</strong>
            </p>

        </div>
    </div>

</body>
</html>
';

/* =========================================================
   EMAIL SETTINGS
========================================================= */

/*
 * Enquiries receive cheyyalsina email.
 */
$to = 'universalloans.co.in@gmail.com';


$subjectPrefix = $formType === 'contact'
    ? 'New Contact Enquiry'
    : 'New ' . $loanType . ' Application';

$subject =
    $subjectPrefix .
    ' - ' .
    $fullName;

/*
 * IMPORTANT:
 * noreply@yourdomain.com ni mee hosting domain email tho replace cheyandi.
 *
 * Example:
 * noreply@universalloans.co.in
 */
$fromEmail =
    'noreply@universalloans.co.in';

$headers = '';
$headers .= "MIME-Version: 1.0\r\n";
$headers .= "Content-Type: text/html; charset=UTF-8\r\n";
$headers .=
    "From: Universal Loans <" .
    $fromEmail .
    ">\r\n";

$headers .=
    "Reply-To: " .
    $fullName .
    " <" .
    $email .
    ">\r\n";

$headers .=
    "X-Mailer: PHP/" .
    phpversion();

/* =========================================================
   SEND EMAIL
========================================================= */

$mailSent = mail(
    $to,
    $subject,
    $mailMessage,
    $headers
);

if ($mailSent) {
    $successMessage =
        $formType === 'contact'
            ? 'Your enquiry was submitted successfully. Our team will contact you shortly.'
            : 'Your loan application was submitted successfully. Our team will contact you shortly.';

    sendResponse(
        true,
        $successMessage
    );
}

error_log(
    sprintf(
        'Universal Loans mail failed. Type: %s, Loan: %s, Name: %s',
        $formType,
        $loanType,
        $fullName
    )
);

sendResponse(
    false,
    'Mail sending failed. Please try again or contact us by phone.',
    500
);