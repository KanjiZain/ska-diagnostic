const emailConfig = {
  senderEmail: process.env.SENDER_EMAIL ?? '',
  senderPassword: process.env.SENDER_PASSWORD ?? '',
  receiverEmail: process.env.RECEIVER_EMAIL ?? '',
}

export default emailConfig
