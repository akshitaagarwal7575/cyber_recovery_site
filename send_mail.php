<?php
$official = 'officialrecoveryservice1529@gmail.com';

function getp($k){ return isset($_POST[$k])?trim($_POST[$k]):''; }

$victimName = getp('victimName');
$mobile = getp('mobile');
$scamDate = getp('scamDate');
$amount = getp('amount');
$howPaid = getp('howPaid');
$email = getp('email');
$state = getp('state');
$caseId = getp('caseId')?:'CS-152952';

$report = "Case ID: $caseId\r\n";
$report .= "Victim Name: $victimName\r\n";
$report .= "Mobile: $mobile\r\n";
$report .= "Scam Date: $scamDate\r\n";
$report .= "Amount Lost: $amount\r\n";
$report .= "How Paid: $howPaid\r\n";
$report .= "Email: $email\r\n";
$report .= "State: $state\r\n";
$report .= "\r\n-- End of Report --\r\n";

$attachments = array();
if(!empty($_FILES['files'])){
    $files = $_FILES['files'];
    for($i=0;$i<count($files['name']);$i++){
        if($files['error'][$i]===0){
            $tmp = $files['tmp_name'][$i];
            $name = basename($files['name'][$i]);
            $data = file_get_contents($tmp);
            $attachments[] = array('name'=>$name,'data'=>$data);
        }
    }
}

function send_with_attachments($to, $subject, $message, $from, $attachments=array()){
    $boundary = md5(time());
    $headers = "From: $from\r\n";
    $headers .= "MIME-Version: 1.0\r\n";
    if(count($attachments)>0){
        $headers .= "Content-Type: multipart/mixed; boundary=\"{$boundary}\"\r\n\r\n";
        $body = "--{$boundary}\r\n";
        $body .= "Content-Type: text/plain; charset=\"UTF-8\"\r\n";
        $body .= "Content-Transfer-Encoding: 7bit\r\n\r\n";
        $body .= $message . "\r\n\r\n";
        foreach($attachments as $att){
            $body .= "--{$boundary}\r\n";
            $body .= "Content-Type: application/octet-stream; name=\"".$att['name']."\"\r\n";
            $body .= "Content-Transfer-Encoding: base64\r\n";
            $body .= "Content-Disposition: attachment; filename=\"".$att['name']."\"\r\n\r\n";
            $body .= chunk_split(base64_encode($att['data'])) . "\r\n";
        }
        $body .= "--{$boundary}--";
    } else {
        $headers .= "Content-Type: text/plain; charset=\"UTF-8\"\r\n";
        $body = $message;
    }

    return mail($to, $subject, $body, $headers);
}

$subject1 = "New Recovery Report - $caseId";
$from_admin = "noreply@cyberportal.gov.in";
$sent1 = send_with_attachments($official, $subject1, $report, $from_admin, $attachments);

$subject2 = "आपका रिकवरी अनुरोध प्राप्त — Case ID: $caseId";
$welcome = "Cyber Crime Recovery Cell\r\n";
$welcome .= "आपका रिकवरी अनुरोध प्राप्त हुआ — Case ID: $caseId\r\n";
$welcome .= "Welcome to Cyber Crime Recovery Cell — आपका स्वागत है\r\n\r\n";
$welcome .= "नमस्ते,\r\nधन्यवाद! आपका रिकवरी अनुरोध सफलतापूर्वक प्राप्त हो गया है।\r\n";
$welcome .= "हमारी टीम आपके केस की प्रारम्भिक जाँच कर रही है और 1-2 घंटे के भीतर आपको अपडेट प्रदान करेगी।\r\n\r\n";
$welcome .= "महत्वपूर्ण सूचना:\r\nयह ई-मेल Cyber Crime Recovery Cell की ओर से भेजी गई है।\r\n\r\n";
$welcome .= "कृपया ध्यान दें:\r\n• हम कभी भी आपसे OTP, पासवर्ड या बैंक अकाउंट विवरण नहीं मांगते।\r\n• यदि कोई व्यक्ति “सरकारी अधिकारी” या “Cyber Police” बनकर संपर्क करे — तो किसी भी भुगतान या जानकारी देने से पहले पुष्टि करें।\r\n\r\nTeam — Cyber Crime Recovery Cell\r\nCase ID: $caseId\r\n";

$sent2 = send_with_attachments($email, $subject2, $welcome, $from_admin, array());

if($sent1 && $sent2){
    echo "success|Your report has been submitted. Case ID: $caseId";
} else {
    echo "error|There was a problem sending emails. Check server mail configuration.";
}
?>