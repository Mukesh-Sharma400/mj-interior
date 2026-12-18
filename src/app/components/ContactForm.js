"use client";

import { forwardRef, useId, useRef, useState } from "react";
import styled from "styled-components";
import emailjs from "@emailjs/browser";
import { Toast, useToast } from "@/app/components/Toast";
import { services } from "@/app/data/site";

// Configured via environment variables (see .env.example)
const EMAILJS_SERVICE_ID = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
const EMAILJS_TEMPLATE_ID = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
const EMAILJS_PUBLIC_KEY = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

// Accepts Indian mobile numbers with optional +91 / 91 / 0 prefix and
// spaces, dashes or brackets, e.g. "+91 80977 75115", "08097775115".
// Returns the normalised 10-digit number, or null if invalid.
const normalisePhone = (value) => {
  let digits = value.replace(/[\s\-().]/g, "");
  if (!/^\+?\d+$/.test(digits)) return null;
  digits = digits.replace(/^\+/, "");
  if (digits.length === 12 && digits.startsWith("91")) digits = digits.slice(2);
  else if (digits.length === 11 && digits.startsWith("0"))
    digits = digits.slice(1);
  return /^[6-9]\d{9}$/.test(digits) ? digits : null;
};

// Contact form used by the /contact-us page and the quote popup.
// `defaultService` preselects a service; `onSent` runs after a successful send.
export const ContactForm = forwardRef(function ContactForm(
  { defaultService = "", onSent, firstFieldRef, className },
  ref,
) {
  const form = useRef();
  const id = useId(); // unique label/input ids if more than one form is on a page
  const [isSending, setIsSending] = useState(false);
  const [toast, showToast] = useToast();

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (isSending) return;

    const formEl = form.current;
    if (!formEl.reportValidity()) {
      showToast("Please fill out all required fields correctly");
      return;
    }

    const nameInput = formEl.elements.from_name;
    const emailInput = formEl.elements.from_email;
    const phoneInput = formEl.elements.phone_number;
    const serviceInput = formEl.elements.service;
    const messageInput = formEl.elements.message;

    // Short names like "Raj" or "Om" are valid; just require a letter
    const name = nameInput.value.trim();
    if (name.length < 2 || !/\p{L}/u.test(name)) {
      showToast("Please enter your name");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(emailInput.value.trim())) {
      showToast("Please enter a valid email address");
      return;
    }

    const phone = normalisePhone(phoneInput.value);
    if (!phone) {
      showToast("Please enter a valid 10-digit mobile number");
      return;
    }

    const message = messageInput.value.trim();
    if (message.length < 10) {
      showToast("Please tell us a little more (at least 10 characters)");
      return;
    }

    if (!EMAILJS_SERVICE_ID || !EMAILJS_TEMPLATE_ID || !EMAILJS_PUBLIC_KEY) {
      console.error(
        "EmailJS is not configured. Set NEXT_PUBLIC_EMAILJS_SERVICE_ID, NEXT_PUBLIC_EMAILJS_TEMPLATE_ID and NEXT_PUBLIC_EMAILJS_PUBLIC_KEY.",
      );
      showToast("Oops something went wrong, please try again");
      return;
    }

    // Send cleaned-up values. The chosen service goes at the top of the
    // message, so it arrives without changing the EmailJS template.
    nameInput.value = name;
    emailInput.value = emailInput.value.trim();
    phoneInput.value = phone;
    const service = serviceInput.value;
    if (service) {
      messageInput.value = `Service needed: ${service}\n\n${message}`;
    }

    setIsSending(true);
    emailjs
      .sendForm(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        formEl,
        EMAILJS_PUBLIC_KEY,
      )
      .then(
        () => {
          showToast("Message sent, thank you for contacting us!");
          formEl.reset();
          onSent?.();
        },
        () => {
          // Put the message back as the person typed it
          messageInput.value = message;
          showToast("Oops something went wrong, please try again");
        },
      )
      .finally(() => setIsSending(false));
  };

  return (
    <>
      <Toast toast={toast} />
      <Form
        ref={(node) => {
          form.current = node;
          if (typeof ref === "function") ref(node);
          else if (ref) ref.current = node;
        }}
        onSubmit={handleSendMessage}
        className={className}
      >
        <Field>
          <Label htmlFor={`${id}-from_name`}>Full name</Label>
          <Input
            ref={firstFieldRef}
            id={`${id}-from_name`}
            name="from_name"
            placeholder="John Doe"
            autoComplete="name"
            required
          />
        </Field>
        <Row>
          <Field>
            <Label htmlFor={`${id}-phone_number`}>Phone</Label>
            <Input
              id={`${id}-phone_number`}
              name="phone_number"
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              placeholder="98765 43210"
              required
            />
          </Field>
          <Field>
            <Label htmlFor={`${id}-from_email`}>Email</Label>
            <Input
              id={`${id}-from_email`}
              name="from_email"
              type="email"
              inputMode="email"
              autoComplete="email"
              placeholder="john.doe@gmail.com"
              required
            />
          </Field>
        </Row>
        <Field>
          <Label htmlFor={`${id}-service`}>Service needed</Label>
          <SelectWrapper>
            <Select
              id={`${id}-service`}
              name="service"
              defaultValue={defaultService}
            >
              <option value="">Not sure yet / multiple services</option>
              {services.map((service) => (
                <option key={service.slug} value={service.name}>
                  {service.name}
                </option>
              ))}
            </Select>
            <i className="bi bi-chevron-down" aria-hidden="true" />
          </SelectWrapper>
        </Field>
        <Field>
          <Label htmlFor={`${id}-message`}>Project details</Label>
          <TextArea
            id={`${id}-message`}
            name="message"
            placeholder="E.g. 2BHK interiors in Koparkhairne: kitchen, wardrobes and false ceiling"
            required
          />
        </Field>
        <SubmitButton type="submit" disabled={isSending} aria-busy={isSending}>
          {isSending ? "Sending..." : "Send Request"}
          {!isSending && <i className="bi bi-arrow-right" aria-hidden="true" />}
        </SubmitButton>
      </Form>
    </>
  );
});

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

const Row = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;

  @media (max-width: 520px) {
    grid-template-columns: 1fr;
  }
`;

const Field = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
`;

const Label = styled.label`
  font-size: 13px;
  font-weight: 700;
  letter-spacing: 0.02em;
  color: ${({ theme }) => theme.colors.ink};
`;

const fieldStyles = ({ theme }) => `
  width: 100%;
  font-size: 16px;
  padding: 0 16px;
  border-radius: ${theme.radii.sm};
  border: 1.5px solid ${theme.colors.line};
  background: ${theme.colors.paper};
  transition: border-color 0.2s ease, box-shadow 0.2s ease, background-color 0.2s ease;

  &::placeholder {
    color: #9a9087;
  }

  &:focus {
    outline: none;
    border-color: ${theme.colors.gold};
    background: ${theme.colors.surface};
    box-shadow: ${theme.shadows.focus};
  }
`;

const Input = styled.input`
  ${fieldStyles}
  height: 50px;
`;

const SelectWrapper = styled.div`
  position: relative;

  i {
    position: absolute;
    right: 16px;
    top: 50%;
    transform: translateY(-50%);
    font-size: 12px;
    pointer-events: none;
    color: ${({ theme }) => theme.colors.muted};
  }
`;

const Select = styled.select`
  ${fieldStyles}
  height: 50px;
  appearance: none;
  padding-right: 40px;
  cursor: pointer;
`;

const TextArea = styled.textarea`
  ${fieldStyles}
  min-height: 120px;
  padding-top: 12px;
  padding-bottom: 12px;
  resize: vertical;
`;

const SubmitButton = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  width: 100%;
  height: 54px;
  margin-top: 4px;
  border-radius: ${({ theme }) => theme.radii.pill};
  font-size: 15px;
  font-weight: 700;
  letter-spacing: 0.02em;
  color: ${({ theme }) => theme.colors.onDark};
  background: ${({ theme }) => theme.colors.ink};
  transition: background-color 0.2s ease;

  &:hover:not(:disabled) {
    background: ${({ theme }) => theme.colors.inkSoft};
  }

  i {
    color: ${({ theme }) => theme.colors.goldBright};
  }

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`;
