<?php
// send_email.php - Contact form email handler for Leader Powers
header('Content-Type: application/json');

// Check if form was submitted via POST
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['error' => 'Method not allowed']);
    exit;
}

// Get form data
$fullname = isset($_POST['fullname']) ? trim($_POST['fullname']) : '';
$email = isset($_POST['email']) ? trim($_POST['email']) : '';
$mobile = isset($_POST['mobile']) ? trim($_POST['mobile']) : '';
$city = isset($_POST['city']) ? trim($_POST['city']) : '';
$product_interested = isset($_POST['product_interested']) ? trim($_POST['product_interested']) : '';
$message = isset($_POST['message']) ? trim($_POST['message']) : '';

// Validation
$errors = [];

if (empty($fullname)) {
    $errors[] = 'Name is required';
}

if (empty($email) || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    $errors[] = 'Valid email is required';
}

if (empty($mobile)) {
    $errors[] = 'Mobile number is required';
}

if (empty($city)) {
    $errors[] = 'City is required';
}

if (empty($product_interested)) {
    $errors[] = 'Please select a product of interest';
}

if (empty($message)) {
    $errors[] = 'Message is required';
}

// If there are validation errors, return them
if (!empty($errors)) {
    http_response_code(400);
    echo json_encode(['error' => implode(', ', $errors)]);
    exit;
}

// Email configuration
$to = 'digitaltitanspune@gmail.com';
$subject = 'New Contact Form Submission - ' . $product_interested;
$from = 'noreply@leaderpowers.com';

// Email content
$email_body = "
New contact form submission from Leader Powers website:

Name: {$fullname}
Email: {$email}
Mobile: {$mobile}
City: {$city}
Product Interested: {$product_interested}
Message: {$message}

Submitted on: " . date('Y-m-d H:i:s') . "
IP Address: " . $_SERVER['REMOTE_ADDR'] . "
";

// Email headers
$headers = [
    'From: ' . $from,
    'Reply-To: ' . $email,
    'X-Mailer: PHP/' . phpversion(),
    'Content-Type: text/plain; charset=UTF-8'
];

// Send email
$mail_sent = mail($to, $subject, $email_body, implode("\r\n", $headers));

if ($mail_sent) {
    // Send auto-reply to customer
    $customer_subject = 'Thank you for contacting Leader Powers';
    $customer_message = "
Dear {$fullname},

Thank you for your interest in our {$product_interested} services.

We have received your inquiry and our team will get back to you within 24 hours.

Best regards,
Leader Powers & Renewable Energy Solutions
Kolhar Road, Babhaleshwar, Tal: Rahata, PIN 413737, Maharashtra
Phone: +91 9822444542
Email: leaderpowers99@gmail.com
";
    
    $customer_headers = [
        'From: ' . $from,
        'Reply-To: leaderpowers99@gmail.com',
        'X-Mailer: PHP/' . phpversion(),
        'Content-Type: text/plain; charset=UTF-8'
    ];
    
    mail($email, $customer_subject, $customer_message, implode("\r\n", $customer_headers));
    
    echo json_encode(['success' => 'Thank you for your message. We will get back to you soon!']);
} else {
    http_response_code(500);
    echo json_encode(['error' => 'Sorry, there was an error sending your message. Please try again later.']);
}
?>
