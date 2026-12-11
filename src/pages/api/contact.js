import { CONTACT_TO_EMAIL, RESEND_API_KEY } from "astro:env/server";
import { Resend } from "resend";

export const prerender = false;

const limits = {
  fullName: 120,
  email: 254,
  subject: 200,
  message: 5000
};

const isValidEmail = (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

const redirectTo = (request, path) => Response.redirect(new URL(path, request.url), 303);

export async function POST({ request }) {
  if (!RESEND_API_KEY || !CONTACT_TO_EMAIL || !isValidEmail(CONTACT_TO_EMAIL.trim())) {
    console.error("Contact form email configuration is missing or invalid.");
    return redirectTo(request, "/error");
  }

  let formData;
  try {
    formData = await request.formData();
  } catch {
    return redirectTo(request, "/error");
  }

  const website = formData.get("website");
  if (typeof website !== "string" || website.trim()) {
    return redirectTo(request, "/error");
  }

  const fullName = formData.get("fullName");
  const email = formData.get("email");
  const subject = formData.get("subject");
  const message = formData.get("message");

  if (
    typeof fullName !== "string" ||
    typeof email !== "string" ||
    typeof subject !== "string" ||
    typeof message !== "string"
  ) {
    return redirectTo(request, "/error");
  }

  const inquiry = {
    fullName: fullName.trim(),
    email: email.trim(),
    subject: subject.trim(),
    message: message.trim()
  };

  if (
    !inquiry.fullName ||
    inquiry.fullName.length > limits.fullName ||
    !inquiry.email ||
    inquiry.email.length > limits.email ||
    !isValidEmail(inquiry.email) ||
    !inquiry.subject ||
    inquiry.subject.length > limits.subject ||
    !inquiry.message ||
    inquiry.message.length > limits.message
  ) {
    return redirectTo(request, "/error");
  }

  try {
    const resend = new Resend(RESEND_API_KEY);
    const { error } = await resend.emails.send({
      from: "Vigan Website <onboarding@resend.dev>",
      to: [CONTACT_TO_EMAIL.trim()],
      replyTo: inquiry.email,
      subject: `Contact inquiry: ${inquiry.subject.replace(/[\r\n]+/g, " ")}`,
      text: [
        `Name: ${inquiry.fullName}`,
        `Email: ${inquiry.email}`,
        `Subject: ${inquiry.subject}`,
        "",
        "Message:",
        inquiry.message
      ].join("\n")
    });

    if (error) {
      console.error("Resend failed to send contact email:", error.message);
      return redirectTo(request, "/error");
    }
  } catch (error) {
    console.error(
      "Resend failed to send contact email:",
      error instanceof Error ? error.message : "Unknown error"
    );
    return redirectTo(request, "/error");
  }

  return redirectTo(request, "/thanks");
}
