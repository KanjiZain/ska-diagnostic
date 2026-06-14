import { NextRequest, NextResponse } from 'next/server'
import nodemailer from 'nodemailer'
import emailConfig from '@/config/email'

const VALID_OPTIONS = ['Always clear', 'Usually clear', 'Sometimes unclear', 'Often unclear']
const NAME_REGEX = /^[a-zA-Z\s]+$/

export async function POST(req: NextRequest) {
  const { name, organisation, communication } = await req.json()

  if (!name || !organisation || !communication) {
    return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
  }

  if (!NAME_REGEX.test(name)) {
    return NextResponse.json({ error: 'Name must contain letters only' }, { status: 400 })
  }

  if (!NAME_REGEX.test(organisation)) {
    return NextResponse.json({ error: 'Organisation must contain letters only' }, { status: 400 })
  }

  if (!VALID_OPTIONS.includes(communication)) {
    return NextResponse.json({ error: 'Invalid communication option' }, { status: 400 })
  }

  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: emailConfig.senderEmail,
      pass: emailConfig.senderPassword,
    },
  })

  await transporter.sendMail({
    from: emailConfig.senderEmail,
    to: emailConfig.receiverEmail,
    subject: `SKA Task Submission — ${name}`,
    html: `
      <h2>SKA Diagnostic Submission</h2>
      <table cellpadding="8" style="border-collapse:collapse;">
        <tr>
          <td><strong>Name</strong></td>
          <td>${name}</td>
        </tr>
        <tr>
          <td><strong>Organisation</strong></td>
          <td>${organisation}</td>
        </tr>
        <tr>
          <td><strong>Communication</strong></td>
          <td>${communication}</td>
        </tr>
      </table>
    `,
  })

  return NextResponse.json({ success: true })
}
