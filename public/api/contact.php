<?php
header('Content-Type: application/json; charset=UTF-8');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['success' => false, 'error' => 'Method not allowed']);
    exit;
}

$raw = file_get_contents('php://input');
$data = json_decode($raw, true);

if (!is_array($data)) {
    http_response_code(400);
    echo json_encode(['success' => false, 'error' => 'Invalid request payload']);
    exit;
}

$name = trim(strip_tags($data['name'] ?? ''));
$email = trim($data['email'] ?? '');
$phone = trim(strip_tags($data['phone'] ?? ''));
$projectType = trim(strip_tags($data['projectType'] ?? 'General Inquiry'));
$message = trim(strip_tags($data['message'] ?? ''));

if ($name === '' || $email === '' || $message === '') {
    http_response_code(400);
    echo json_encode(['success' => false, 'error' => 'Please fill in all required fields.']);
    exit;
}

if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    http_response_code(400);
    echo json_encode(['success' => false, 'error' => 'Please enter a valid email address.']);
    exit;
}

// Prevent email header injection
$safeEmail = str_replace(["\r", "\n"], '', $email);
$safeName = str_replace(["\r", "\n"], '', $name);

$to = 'info@rubysoft.in';
$subject = "New RubySoft Inquiry: {$projectType} from {$safeName}";

$body = "New contact form submission from RubySoft website:\n\n";
$body .= "Name: {$name}\n";
$body .= "Email: {$safeEmail}\n";
$body .= "Phone / WhatsApp: " . ($phone !== '' ? $phone : 'Not provided') . "\n";
$body .= "Project Type: {$projectType}\n\n";
$body .= "Message:\n{$message}\n";

$headers = [
    'From: RubySoft Website <info@rubysoft.in>',
    "Reply-To: {$safeName} <{$safeEmail}>",
    'Content-Type: text/plain; charset=UTF-8',
    'X-Mailer: PHP/' . phpversion(),
];

$sent = mail($to, $subject, $body, implode("\r\n", $headers));

if ($sent) {
    echo json_encode(['success' => true]);
} else {
    http_response_code(500);
    echo json_encode(['success' => false, 'error' => 'Failed to send email. Please try again later.']);
}
