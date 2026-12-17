export function generateOtp() {
 return Math.floor(100000 + Math.random() * 900000).toString();
}


export function getOtpHtml(otp) {
 return `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta http-equiv="X-UA-Compatible" content="IE=edge">
     <meta name="viewport" content="width=device-width, initial-scale=1.0">
     <title>OTP Verification</title>
     <style>
        body {
            font-family: Arial, sans-serif;
            background-color: #f4f4f4;
            margin: 0;
            padding: 0;
        }
        .container {
          max-width: 600px;
          margin: 50px auto;
          background-color: #fff;
          padding: 20px;
          border-radius: 8px;
          box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);
        }
        .otp{
            font-size: 24px;
            font-weight: bold;
            color: #333;
           }
             < /style>
</head>
<body>
    < class="container">

        <h2>OTP Verification</h2>
        <p>Your OTP for verification is:</p>
        <p classs="otp">${otp}</p>
        <p>Please use this OTP to complete your verification process. This OTP is valid for a limited time.</p>
        <p>If you did not request this, please ignore this email.</p>
    </div>
</body>
</html >`;
}
