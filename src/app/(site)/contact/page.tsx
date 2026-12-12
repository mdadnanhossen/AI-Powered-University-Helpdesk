"use client";

import * as React from "react";
import Link from "next/link";
import {
  ArrowRightIcon,
  ClockIcon,
  InfoIcon,
  MailIcon,
  MapPinIcon,
  PhoneIcon,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  NativeSelect,
  NativeSelectOption,
} from "@/components/ui/native-select";
import { TICKET_CATEGORIES } from "@/lib/data/meta";

const contactChannels = [
  {
    icon: MailIcon,
    label: "Email",
    value: "Not published yet",
    note: "Contact details are not available yet",
  },
  {
    icon: PhoneIcon,
    label: "Phone",
    value: "Not published yet",
    note: "Contact details are not available yet",
  },
  {
    icon: MapPinIcon,
    label: "Campus office",
    value: "Not published yet",
    note: "Office details are not available yet",
  },
  {
    icon: ClockIcon,
    label: "Response window",
    value: "Not published yet",
    note: "Service targets are not available yet",
  },
];

export default function ContactPage() {
  const [name, setName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [category, setCategory] = React.useState("");
  const [subject, setSubject] = React.useState("");
  const [message, setMessage] = React.useState("");

  return (
    <>
      <section className="border-b bg-muted/40">
        <div className="mx-auto w-full max-w-6xl px-4 py-14 text-center sm:px-6 lg:px-8">
          <p className="text-xs font-semibold tracking-widest text-brand uppercase">
            Contact
          </p>
          <h1 className="mx-auto mt-3 max-w-2xl font-heading text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
            Talk to the helpdesk team
          </h1>
          <p className="mx-auto mt-3 max-w-xl text-sm text-muted-foreground sm:text-base">
            The contact form is not connected to a backend yet. If you need
            help now, open a support ticket instead — tickets are tracked end
            to end.
          </p>
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12">
          <div className="rounded-2xl border bg-card p-5 shadow-[0_1px_2px_rgba(15,23,42,0.04)] sm:p-7">
            <div>
              <h2 className="font-heading text-lg font-semibold">
                Send a message
              </h2>
              <p className="mt-1 text-sm text-muted-foreground">
                No data available yet.
              </p>
            </div>

            <div className="mt-4 flex gap-3 rounded-lg border border-dashed bg-muted/50 p-3 text-xs leading-relaxed text-muted-foreground">
              <InfoIcon className="mt-0.5 size-4 shrink-0" />
              <span>
                The contact form is not available yet — there is no backend
                endpoint to deliver messages, so nothing would be sent. This
                form is disabled to avoid implying otherwise.
              </span>
            </div>

            <div className="mt-6 space-y-4 opacity-60" aria-disabled="true">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <Label htmlFor="contact-name">Your name</Label>
                  <Input
                    id="contact-name"
                    value={name}
                    placeholder="Your name"
                    disabled
                    onChange={(event) => setName(event.target.value)}
                  />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="contact-email">Email</Label>
                  <Input
                    id="contact-email"
                    type="email"
                    value={email}
                    placeholder="you@student.nubt.edu.bd"
                    disabled
                    onChange={(event) => setEmail(event.target.value)}
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <Label htmlFor="contact-category">Topic</Label>
                  <NativeSelect
                    id="contact-category"
                    value={category}
                    disabled
                    onChange={(event) => setCategory(event.target.value)}
                    className="w-full"
                  >
                    <NativeSelectOption value="">
                      Choose a topic
                    </NativeSelectOption>
                    {TICKET_CATEGORIES.map((item) => (
                      <NativeSelectOption key={item} value={item}>
                        {item}
                      </NativeSelectOption>
                    ))}
                  </NativeSelect>
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="contact-subject">Subject</Label>
                  <Input
                    id="contact-subject"
                    value={subject}
                    placeholder="Short summary"
                    disabled
                    onChange={(event) => setSubject(event.target.value)}
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="contact-message">Message</Label>
                <Textarea
                  id="contact-message"
                  rows={6}
                  value={message}
                  placeholder="Tell us what you need help with…"
                  disabled
                  onChange={(event) => setMessage(event.target.value)}
                />
              </div>

              <Button type="button" disabled>
                Send message
              </Button>
            </div>

            <div className="mt-6 flex flex-wrap gap-2">
              <Button render={<Link href="/dashboard/tickets/new" />}>
                Create a support ticket <ArrowRightIcon />
              </Button>
              <Button
                variant="outline"
                render={<Link href="/faqs" />}
              >
                Browse FAQs
              </Button>
            </div>
          </div>

          <div className="space-y-4">
            {contactChannels.map((channel) => {
              const Icon = channel.icon;
              return (
                <div
                  key={channel.label}
                  className="flex gap-4 rounded-xl border bg-card p-4"
                >
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-brand-soft text-brand">
                    <Icon className="size-5" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs text-muted-foreground">
                      {channel.label}
                    </p>
                    <p className="truncate text-sm font-semibold">
                      {channel.value}
                    </p>
                    <p className="text-[0.68rem] text-muted-foreground">
                      {channel.note}
                    </p>
                  </div>
                </div>
              );
            })}

            <div className="rounded-xl border border-dashed bg-muted/50 p-4 text-xs leading-relaxed text-muted-foreground">
              Prefer self-service? Browse the published FAQs, or raise a
              support ticket — every ticket keeps its status and history in one
              thread.
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
