<<<<<<< HEAD
This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
=======
# AI-Powered University Helpdesk

> **Status: Planning and design stage.** This repository currently contains project documents and UI/UX design files only. The backend, database, authentication, and Gemini integration are **not implemented yet**. The UI designs are a front-end demonstration with sample data.

**Course:** CSE4104 – Software Development III
**University:** Northern University of Business and Technology, Khulna
**Department:** Computer Science and Engineering
**Team:** CSE4104-7F-T09 (Section 7F)
**Course Teacher:** Md. Riaz Mahmud, Assistant Professor

## Project Description

AI-Powered University Helpdesk is a planned full-stack web application that helps students get quick answers to university-related questions (admission, course registration, fees, examinations, academic rules, departments, and campus facilities). The backend will use the Google Gemini API to write answers from admin-managed university information, conversations will be stored in MongoDB, and an admin panel will let staff monitor conversations, handle unresolved queries, and manage student accounts.

## Planned Features

- **Student:** registration, login, logout, profile, AI chatbot, answer feedback, chat history.
- **AI:** natural-language answers with Gemini, conversation context, answers based on admin-managed information, safe handling of unknown questions.
- **Admin:** student accounts, conversation monitoring, unresolved queries, university information management.
- **Optional future work:** document/PDF question answering, semantic search, Bengali support, support tickets, Google sign-in, password reset.

## UI/UX Design

The design uses a dark navy theme with indigo accents. Screenshots are in [`design/screenshots/`](design/screenshots/).

| Screen | File |
|---|---|
| Landing page | `University_Helpdesk_Full_Page.png` |
| Login | `login.png` |
| Registration | `Registration.png` |
| AI chatbot | `Ai_chatbot.png` |
| About Us | `About_Us.png` |
| Contact Us | `Contact_Us.png` |
| Help Center | `Help_Center.png` |
| FAQs | `FAQs.png` |

Student dashboard, profile, My Conversations, and the admin screens are **proposed** and have no design yet. The Figma link will be added to `design/README.md` when available.

## Technology Stack

| Component | Technology |
|---|---|
| Frontend | React.js / Next.js |
| Styling | Tailwind CSS |
| Backend | Node.js + Express.js |
| Database | MongoDB Atlas |
| AI Service | Google Gemini API (model to be finalized) |
| Version Control | Git / GitHub |
| Deployment | Vercel |
| Design | Figma |

## Development Roadmap (relative weeks, not official dates)

| Week | Focus |
|---|---|
| 06 | Project setup and backend foundation |
| 07 | Authentication and database |
| 08 | Frontend development |
| 09 | AI integration |
| 10 | Chat history and admin features |
| 11 | Testing and debugging |
| 12 | Final integration and deployment |

## Planned Repository Structure

```text
AI-Powered-University-Helpdesk/
|-- README.md
|-- .gitignore
|-- frontend/        Next.js + Tailwind CSS application (planned)
|-- backend/         Node.js + Express.js API (planned)
|-- database/        schema notes and seed scripts (planned)
|-- documentation/   proposal, SRS, system design, UI design and planning
`-- design/          screenshots, diagrams, Figma link
```

## Getting Started

Setup instructions are not available yet because the project has not been set up. They will be added in Week 06 after the folders and tools are configured. API keys and database credentials must be kept in `.env` files and must never be committed.

## Development Status

- [x] Team formation and idea selection (Week 01)
- [x] Project proposal prepared (Week 02)
- [x] SRS and diagrams prepared (Week 03)
- [x] System design prepared (Week 04)
- [x] UI/UX design and development planning prepared (Week 05)
- [ ] Project setup and backend foundation
- [ ] Authentication and database
- [ ] Frontend development
- [ ] AI integration
- [ ] Chat history and admin features
- [ ] Testing and debugging
- [ ] Final integration and deployment

## Team

| No. | Name | Student ID | Role |
|---|---|---|---|
| 01 | Md. Adnan Hossen (Team Leader) | 11230121135 | Team Leader / Backend / Authentication |
| 02 | Sheikh Mirazur Rahman Nayon | 11230121131 | Frontend / AI Integration |
| 03 | Jaber | 11230121105 | Database / Testing |
| 04 | Sazid Hasan | 11230121122 | Documentation / Deployment |

## License

No license has been selected yet.
>>>>>>> c4aac318bc7940a4e5fec54bd59a4cb80d52df37
